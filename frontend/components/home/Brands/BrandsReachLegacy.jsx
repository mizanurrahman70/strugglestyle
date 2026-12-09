import { getBrands, getMarkets, getReachIntro } from '@/services/catalog';
import { BrandsReachView } from './BrandsReach';

// Reads the current content layer. Removed with the old services at cut-over (task 11.4).
export async function BrandsReach() {
  const [intro, markets, brands] = await Promise.all([getReachIntro(), getMarkets(), getBrands()]);
  return <BrandsReachView intro={intro} markets={markets} brands={brands} />;
}
