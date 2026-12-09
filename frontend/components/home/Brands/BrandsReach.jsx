import { BrandReach } from '@/components/shared/BrandReach/BrandReach';
import { homeRows } from '@/components/shared/BrandReach/utils';

// "Trusted by brands worldwide" on Home: a pure view over the intro, the market pills and the brand list.
export function BrandsReachView({ intro, markets, brands }) {
  return <BrandReach intro={intro} markets={markets} rows={homeRows(brands)} variant="home" />;
}
