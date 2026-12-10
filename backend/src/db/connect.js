// MongoDB connection (design D2, D10). Publishing uses multi-document transactions, which need a replica set
// (MongoDB Atlas, or a local `mongod --replSet rs0`), so the server refuses to start on a standalone server.
import mongoose from 'mongoose';

export class DatabaseError extends Error {
  constructor(message, cause) {
    super(message, { cause });
    this.name = 'DatabaseError';
  }
}

/** Hides the password in a connection string before it is printed. */
export function redactUri(uri) {
  return uri.replace(/\/\/([^:@/]+):([^@/]+)@/, '//$1:***@');
}

/**
 * Throws unless the connected server is a replica-set member or a mongos (sharded cluster, also transactional).
 * @param {import('mongodb').Db} db
 */
export async function assertReplicaSet(db) {
  const hello = await db.admin().command({ hello: 1 });
  if (hello.setName || hello.msg === 'isdbgrid') return hello.setName ?? 'mongos';
  throw new DatabaseError(
    'MongoDB is running as a standalone server, but publishing needs transactions, which need a replica set. ' +
      'Start mongod with --replSet rs0 and run rs.initiate() once (see backend/README.md), or use MongoDB Atlas.',
  );
}

/**
 * Creates each registered model's collection and indexes. Safe to run on every start: existing ones are kept.
 * @param {import('mongoose').Connection} conn
 */
export async function ensureCollections(conn) {
  for (const model of Object.values(conn.models)) {
    await model.createCollection();
    await model.createIndexes();
  }
}

/**
 * Opens the default mongoose connection, checks for a replica set and creates collections and indexes.
 * Rejects with a DatabaseError that names the database connection when anything fails.
 * @param {string} uri
 * @param {{ serverSelectionTimeoutMS?: number }} [options]
 */
export async function connectDatabase(uri, { serverSelectionTimeoutMS = 5000 } = {}) {
  mongoose.set('strictQuery', true);
  // Indexes are created explicitly in ensureCollections, so startup fails loudly if one cannot be built.
  mongoose.set('autoIndex', false);
  mongoose.set('autoCreate', false);
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS });
  } catch (err) {
    throw new DatabaseError(`Could not connect to MongoDB at ${redactUri(uri)} (MONGODB_URI): ${err.message}`, err);
  }
  try {
    await assertReplicaSet(mongoose.connection.db);
    await ensureCollections(mongoose.connection);
  } catch (err) {
    await mongoose.disconnect();
    if (err instanceof DatabaseError) throw err;
    throw new DatabaseError(`MongoDB setup failed on ${redactUri(uri)}: ${err.message}`, err);
  }
  return mongoose.connection;
}

export const isDatabaseReady = () => mongoose.connection.readyState === mongoose.ConnectionStates.connected;

export const disconnectDatabase = () => mongoose.disconnect();
