// An in-memory MongoDB replica set for service tests (publishing uses transactions).
import { MongoMemoryReplSet } from 'mongodb-memory-server';
import { connectDatabase, disconnectDatabase } from '../../src/db/connect.js';
import { Entry, Media, Page, Version } from '../../src/models/index.js';

export async function startTestDatabase() {
  const repl = await MongoMemoryReplSet.create({ replSet: { count: 1 } });
  await connectDatabase(repl.getUri());
  return {
    async clear() {
      await Promise.all([Page.deleteMany({}), Entry.deleteMany({}), Version.deleteMany({}), Media.deleteMany({})]);
    },
    async stop() {
      await disconnectDatabase();
      await repl.stop();
    },
  };
}

/** A clock that moves forward one second per call, so version order is never a tie. */
export function steppingClock(start = '2026-12-01T10:00:00Z') {
  let t = new Date(start).getTime();
  return () => new Date((t += 1000));
}
