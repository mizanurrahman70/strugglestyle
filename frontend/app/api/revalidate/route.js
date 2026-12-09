// The CMS API calls this after a publish (spec: cms-site-integration).
import { revalidateTag } from 'next/cache';
import { createRevalidateHandler } from '@/utils/revalidate';

export const POST = createRevalidateHandler({
  getSecret: () => process.env.REVALIDATE_SECRET,
  revalidate: revalidateTag,
});
