import site from '../config/site.json';
import { BOOKING_ENABLED } from './features';

export const dynamic = 'force-static';

export default function sitemap() {
  return [
    { url: `${site.url}/` },
    { url: `${site.url}/colleagues` },
    ...(BOOKING_ENABLED ? [{ url: `${site.url}/booking` }] : []),
  ];
}
