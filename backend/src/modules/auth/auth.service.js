// Admin accounts, login, refresh-token rotation and access-token checks (spec admin-auth, design D8).
import { createHash, randomBytes } from 'node:crypto';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { HttpError } from '#common/errors/http-error.js';
import { Admin } from './admin.model.js';
import { Session } from './session.model.js';

export const ACCESS_TTL_SECONDS = 15 * 60;
export const REFRESH_TTL_SECONDS = 7 * 24 * 60 * 60;
export const MIN_PASSWORD_LENGTH = 12;
const ISSUER = 'strugglestyle';
const AUDIENCE = 'strugglestyle-admin';
const USERNAME = /^[a-z0-9][a-z0-9._-]{2,31}$/;

const sha256 = (value) => createHash('sha256').update(value).digest('hex');
const publicAdmin = (a) => ({ id: String(a._id), name: a.name || a.username, username: a.username });

/**
 * @param {object} options
 * @param {{ jwtAccessSecret: string }} options.config
 * @param {number} [options.bcryptCost] 12 in production; tests lower it to stay fast.
 * @param {() => Date} [options.now]
 */
export function createAuthService({ config, bcryptCost = 12, now = () => new Date() }) {
  // Compared against when the username is unknown, so a wrong username takes as long as a wrong password.
  const dummyHash = bcrypt.hashSync('not-a-real-password', bcryptCost);

  const signAccess = (admin) =>
    jwt.sign({ role: admin.role, tv: admin.tokenVersion }, config.jwtAccessSecret, {
      algorithm: 'HS256',
      subject: String(admin._id),
      issuer: ISSUER,
      audience: AUDIENCE,
      expiresIn: ACCESS_TTL_SECONDS,
    });

  async function issueRefresh(admin, familyId = randomBytes(16).toString('hex')) {
    const token = randomBytes(32).toString('base64url');
    await Session.create({
      adminId: admin._id,
      familyId,
      tokenHash: sha256(token),
      expiresAt: new Date(now().getTime() + REFRESH_TTL_SECONDS * 1000),
    });
    return token;
  }

  const tokensFor = async (admin, familyId) => ({ accessToken: signAccess(admin), refreshToken: await issueRefresh(admin, familyId) });

  return {
    /**
     * Creates an admin. `enforceMinLength: false` is for the account made from the environment.
     * @returns {Promise<{ id: string, username: string, name: string }>}
     */
    async createAdmin({ username, password, name = '', enforceMinLength = true }) {
      const clean = String(username ?? '')
        .trim()
        .toLowerCase();
      if (!USERNAME.test(clean)) {
        throw new HttpError(400, 'invalid_username', 'Username must be 3-32 characters: letters, numbers, dot, dash or underscore');
      }
      if (typeof password !== 'string' || password.length === 0) throw new HttpError(400, 'invalid_password', 'Password is required');
      if (enforceMinLength && password.length < MIN_PASSWORD_LENGTH) {
        throw new HttpError(400, 'password_too_short', `Password must be at least ${MIN_PASSWORD_LENGTH} characters`);
      }
      if (await Admin.exists({ username: clean })) throw new HttpError(409, 'username_taken', `An admin named "${clean}" already exists`);
      const passwordHash = await bcrypt.hash(password, bcryptCost);
      try {
        const admin = await Admin.create({ username: clean, name, passwordHash });
        return { id: String(admin._id), username: admin.username, name: admin.name };
      } catch (err) {
        if (err?.code === 11000) throw new HttpError(409, 'username_taken', `An admin named "${clean}" already exists`);
        throw err;
      }
    },

    /**
     * Creates the admin named by the environment when no admin has that username. Never changes an existing password.
     * @returns {Promise<'created' | 'exists' | 'none'>}
     */
    async bootstrapEnvAdmin(envAdmin, { isProduction = false, log = console } = {}) {
      if (!envAdmin) return 'none';
      if (isProduction && envAdmin.password.length < MIN_PASSWORD_LENGTH) {
        log.warn?.(`[auth] DEV_ADMIN_PASSWORD is shorter than ${MIN_PASSWORD_LENGTH} characters. Change it before real use.`);
      }
      try {
        await this.createAdmin({
          username: envAdmin.username,
          password: envAdmin.password,
          name: 'Administrator',
          enforceMinLength: false,
        });
        log.info?.(`[auth] Created admin "${envAdmin.username.toLowerCase()}" from the environment.`);
        return 'created';
      } catch (err) {
        if (err instanceof HttpError && err.code === 'username_taken') return 'exists';
        throw err;
      }
    },

    /** @returns {Promise<{ admin: ReturnType<typeof publicAdmin>, accessToken: string, refreshToken: string }>} */
    async login(username, password) {
      const fail = () => new HttpError(401, 'invalid_credentials', 'Username or password is incorrect');
      if (typeof username !== 'string' || typeof password !== 'string') throw fail();
      const admin = await Admin.findOne({ username: username.trim().toLowerCase() });
      const ok = await bcrypt.compare(password, admin?.passwordHash ?? dummyHash);
      if (!admin || !ok) throw fail();
      admin.lastLoginAt = now();
      await admin.save();
      return { admin: publicAdmin(admin), ...(await tokensFor(admin)) };
    },

    /** Rotates a refresh token. A token that was already used ends every session of its admin. */
    async refresh(refreshToken) {
      const invalid = () => new HttpError(401, 'invalid_session', 'Please sign in again');
      if (typeof refreshToken !== 'string' || !refreshToken) throw invalid();
      const session = await Session.findOne({ tokenHash: sha256(refreshToken) });
      if (!session) throw invalid();
      if (session.revokedAt) {
        await Session.updateMany({ adminId: session.adminId, revokedAt: null }, { revokedAt: now() });
        await Admin.updateOne({ _id: session.adminId }, { $inc: { tokenVersion: 1 } });
        throw invalid();
      }
      if (session.expiresAt <= now()) throw invalid();
      // The conditional update means only one of two simultaneous refreshes with the same token can rotate it.
      const rotated = await Session.updateOne({ _id: session._id, revokedAt: null }, { revokedAt: now() });
      if (rotated.modifiedCount !== 1) throw invalid();
      const admin = await Admin.findById(session.adminId);
      if (!admin) throw invalid();
      return { admin: publicAdmin(admin), ...(await tokensFor(admin, session.familyId)) };
    },

    /** Invalidates the presented refresh token. An unknown token is ignored. */
    async logout(refreshToken) {
      if (typeof refreshToken !== 'string' || !refreshToken) return;
      await Session.updateOne({ tokenHash: sha256(refreshToken), revokedAt: null }, { revokedAt: now() });
    },

    /** Verifies an access token and that the admin still exists with the same token version. */
    async authenticate(accessToken) {
      if (typeof accessToken !== 'string' || !accessToken) return null;
      let claims;
      try {
        claims = jwt.verify(accessToken, config.jwtAccessSecret, { algorithms: ['HS256'], issuer: ISSUER, audience: AUDIENCE });
      } catch {
        return null;
      }
      const admin = await Admin.findById(claims.sub);
      if (!admin || admin.tokenVersion !== claims.tv) return null;
      return publicAdmin(admin);
    },
  };
}
