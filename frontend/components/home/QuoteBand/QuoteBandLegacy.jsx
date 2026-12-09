import { getQuoteBand } from '@/services/home';
import { getSiteSettings } from '@/services/settings';
import { QuoteBandView } from './QuoteBand';

// Reads the current content layer. Removed with the old services at cut-over (task 11.4).
export async function QuoteBand() {
  const [band, settings] = await Promise.all([getQuoteBand(), getSiteSettings()]);
  return <QuoteBandView band={band} settings={settings} />;
}
