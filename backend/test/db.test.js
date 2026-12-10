import assert from 'node:assert/strict';
import { after, before, describe, test } from 'node:test';
import mongoose from 'mongoose';
import { MongoMemoryReplSet, MongoMemoryServer } from 'mongodb-memory-server';
import { assertReplicaSet, connectDatabase, DatabaseError, disconnectDatabase, isDatabaseReady, redactUri } from '../src/db/connect.js';

const uniqueSlug = new mongoose.Schema({ key: { type: String, required: true, unique: true }, tags: [String] });
uniqueSlug.index({ tags: 1 });

describe('MongoDB connection (in-memory replica set)', () => {
  let repl;
  before(async () => {
    repl = await MongoMemoryReplSet.create({ replSet: { count: 1 } });
    if (!mongoose.models.TestDoc) mongoose.model('TestDoc', uniqueSlug);
  });
  after(async () => {
    await disconnectDatabase();
    await repl.stop();
  });

  test('connects, passes the replica-set check and creates collections and indexes', async () => {
    const conn = await connectDatabase(repl.getUri());
    assert.equal(isDatabaseReady(), true);
    const indexes = await conn.collection('testdocs').indexes();
    const names = indexes.map((i) => i.name).sort();
    assert.deepEqual(names, ['_id_', 'key_1', 'tags_1']);
    assert.equal(indexes.find((i) => i.name === 'key_1').unique, true);
  });

  test('running startup again against the same database is harmless', async () => {
    await disconnectDatabase();
    await connectDatabase(repl.getUri());
    const indexes = await mongoose.connection.collection('testdocs').indexes();
    assert.equal(indexes.length, 3);
  });
});

describe('MongoDB connection failures', () => {
  after(() => disconnectDatabase());

  test('a standalone server is refused with an explanation', async () => {
    const standalone = await MongoMemoryServer.create();
    try {
      await assert.rejects(connectDatabase(standalone.getUri()), (err) => {
        assert.ok(err instanceof DatabaseError);
        assert.match(err.message, /replica set/);
        return true;
      });
      assert.equal(isDatabaseReady(), false, 'the connection is closed after the refusal');
    } finally {
      await standalone.stop();
    }
  });

  test('an unreachable server names the database connection and hides the password', async () => {
    await assert.rejects(
      connectDatabase('mongodb://admin:s3cret@127.0.0.1:1/x', { serverSelectionTimeoutMS: 300 }),
      (err) => {
        assert.ok(err instanceof DatabaseError);
        assert.match(err.message, /MONGODB_URI/);
        assert.doesNotMatch(err.message, /s3cret/);
        return true;
      },
    );
  });

  test('assertReplicaSet accepts a mongos reply', async () => {
    const db = { admin: () => ({ command: async () => ({ msg: 'isdbgrid' }) }) };
    assert.equal(await assertReplicaSet(db), 'mongos');
  });

  test('redactUri hides only the password', () => {
    assert.equal(redactUri('mongodb+srv://me:pw@cluster0.x.mongodb.net/db'), 'mongodb+srv://me:***@cluster0.x.mongodb.net/db');
    assert.equal(redactUri('mongodb://127.0.0.1:27017/db'), 'mongodb://127.0.0.1:27017/db');
  });
});
