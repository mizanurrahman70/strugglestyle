import { BrandReach } from '@/components/shared/BrandReach/BrandReach';
import { partnerRows } from '@/components/shared/BrandReach/utils';

// "Our partners": the machine-maker and buyer logo marquee with a country filter. It is the shared
// BrandReach section in its `partners` variant, fed from the manufacturing content.
export function Partners({ partners }) {
  return (
    <BrandReach
      intro={partners.intro}
      markets={partners.countries}
      rows={partnerRows(partners.rows)}
      variant="partners"
    />
  );
}
