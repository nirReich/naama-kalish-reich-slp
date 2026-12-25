import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import Providers from './providers';
import './globals.css';
import site from '../config/site.json';

const title = 'נעמה קליש רייך | קלינאית תקשורת ברעננה';
const description = 'אבחון וטיפול לילדים ולמבוגרים בשפה, בדיבור, בקול ובתפקודי הפה, בגישה סבלנית ומקצועית. מוזמנים לשיחת היכרות עם נעמה קליש רייך, קלינאית תקשורת ברעננה.';
const image = '/assets/og-image.jpg';

export const metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  alternates: { canonical: '/' },
  icons: {
    icon: [
      { url: '/icon-dark.png', type: 'image/png', sizes: '192x192', media: '(prefers-color-scheme: dark)' },
      { url: '/icon-light.png', type: 'image/png', sizes: '192x192', media: '(prefers-color-scheme: light)' },
    ],
  },
  openGraph: {
    type: 'website',
    url: '/',
    locale: 'he_IL',
    siteName: 'נעמה קליש רייך',
    title,
    description,
    images: [{ url: image, width: 1200, height: 630, alt: 'נעמה קליש רייך, קלינאית תקשורת' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [image] },
};

export default function RootLayout({ children }) {
  return (
    <html lang="he" dir="rtl">
      <body>
        <AppRouterCacheProvider>
          <Providers>
            {children}
          </Providers>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
