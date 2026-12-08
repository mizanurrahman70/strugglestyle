import { getSiteSettings } from '@/services/settings';
import { HeaderShell } from './HeaderShell';

// Server component: loads the settings, hands the interactive shell plain data.
export async function SiteHeader() {
  const settings = await getSiteSettings();
  return <HeaderShell settings={settings} />;
}
