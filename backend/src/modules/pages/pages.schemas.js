import { z } from 'zod';

/** PATCH /pages/:key/draft */
export const saveDraftBody = z.object({
  sections: z.array(z.unknown(), { error: 'sections must be a list' }),
  baseRev: z.unknown().optional(),
});
