// One refresh token (spec admin-auth, design D8). Only its SHA-256 hash is stored.
// Tokens rotated from the same login share a `familyId`.
import mongoose from 'mongoose';

const { Schema } = mongoose;

const sessionSchema = new Schema(
  {
    adminId: { type: Schema.Types.ObjectId, required: true },
    familyId: { type: String, required: true },
    tokenHash: { type: String, required: true },
    expiresAt: { type: Date, required: true },
    // Set when the token was rotated, logged out or revoked. A revoked token that shows up again is a reuse.
    revokedAt: { type: Date, default: null },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

sessionSchema.index({ tokenHash: 1 }, { unique: true });
sessionSchema.index({ adminId: 1 });
sessionSchema.index({ familyId: 1 });
// MongoDB removes a session once it has expired.
sessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export const Session = mongoose.models.Session ?? mongoose.model('Session', sessionSchema);
