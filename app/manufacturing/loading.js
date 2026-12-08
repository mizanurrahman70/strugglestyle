import { PageSkeleton } from '@/components/loading/PageSkeleton';

// Shown during client-side navigation to /manufacturing (legacy skeleton, layout "manufacturing").
export default function Loading() {
  return <PageSkeleton />;
}
