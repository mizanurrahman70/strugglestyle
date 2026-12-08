import { BrandReach } from '@/components/shared/BrandReach/BrandReach';
import { homeRows } from '@/components/shared/BrandReach/utils';
import { getBrands, getMarkets, getReachIntro } from '@/services/catalog';

// "Trusted by brands worldwide" on Home. Async server section: fetching here, inside the page's error
// boundary, means a failed brand list hides only this section.
export async function BrandsReach() {
  const [intro, markets, brands] = await Promise.all([getReachIntro(), getMarkets(), getBrands()]);
  return <BrandReach intro={intro} markets={markets} rows={homeRows(brands)} variant="home" />;
}
