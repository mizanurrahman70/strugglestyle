import { z } from 'zod';

const data = z.record(z.string(), z.unknown(), { error: 'data must be an object' });

/** POST /collections/:name: `data` is optional, the collection's default entry is used without it. */
export const createEntryBody = z.object({
  slug: z.unknown().optional(),
  data: data.optional(),
});

/** PATCH /collections/:name/:slug/draft */
export const saveDraftBody = z.object({
  data,
  baseRev: z.unknown().optional(),
});
