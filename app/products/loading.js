import { ProductsSkeleton } from '@/components/loading/ProductsSkeleton';

// Shown while the Products route loads during client navigation (design D7).
export default function Loading() {
  return <ProductsSkeleton />;
}
