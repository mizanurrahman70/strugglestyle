import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { z } from 'zod';
import { HttpError } from '#common/errors/http-error.js';
import { validate } from '#common/middleware/validate.js';

const run = (middleware, req) => new Promise((resolve) => middleware(req, {}, (err) => resolve(err)));

describe('validate()', () => {
  const body = z.object({ sections: z.array(z.unknown(), { error: 'sections must be a list' }) });

  test('a valid request passes and gets the parsed values', async () => {
    const req = { body: { sections: [], extra: 1 } };
    assert.equal(await run(validate({ body }), req), undefined);
    assert.deepEqual(req.body, { sections: [] }, 'unknown keys are stripped by the zod object');
  });

  test('an invalid body is 400 invalid_request with the schema message and every issue', async () => {
    const err = await run(validate({ body }), { body: { sections: 'x' } });
    assert.ok(err instanceof HttpError);
    assert.equal(err.status, 400);
    assert.equal(err.code, 'invalid_request');
    assert.equal(err.message, 'sections must be a list');
    assert.deepEqual(err.details.issues, [{ path: 'sections', message: 'sections must be a list' }]);
  });

  test('a missing body is checked as an empty object, so the same message applies', async () => {
    const err = await run(validate({ body }), {});
    assert.equal(err.message, 'sections must be a list');
  });

  test('req.body is untouched when any part fails', async () => {
    const original = { sections: [], n: 'x' };
    const req = { body: original, params: { id: 'abc' } };
    const err = await run(validate({ body, params: z.object({ id: z.string().regex(/^\d+$/, 'id must be a number') }) }), req);
    assert.equal(err.message, 'id must be a number');
    assert.equal(req.body, original);
  });

  test('query is replaced even when it is a getter, as in Express 5', async () => {
    const req = Object.create({
      get query() {
        return { page: '2' };
      },
    });
    await run(validate({ query: z.object({ page: z.string() }) }), req);
    assert.deepEqual(req.query, { page: '2' });
  });
});
