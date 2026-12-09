// Strapi calls this on publish, unpublish, delete and media update (design D7).
import { revalidateTag } from 'next/cache';
import { createRevalidateHandler } from '@/utils/revalidate';

export const POST = createRevalidateHandler({
  getSecret: () => process.env.STRAPI_REVALIDATE_SECRET,
  revalidate: revalidateTag,
});
