import { metadata as siteMetadata } from '../layout';
import ColleaguesPage from './ColleaguesPage';

const title = 'שירותים לעמיתים | נעמה קליש רייך, קלינאית תקשורת';
const description = 'הדרכות, ייעוצים, סדנאות ולמידת עמיתים לקלינאיות ולקלינאי תקשורת, לסטודנטים ולמטפלים מתחומים אחרים, עם נעמה קליש רייך, קלינאית תקשורת ברעננה.';

export const metadata = {
  title,
  description,
  alternates: { canonical: '/colleagues' },
  openGraph: { ...siteMetadata.openGraph, url: '/colleagues', title, description },
  twitter: { ...siteMetadata.twitter, title, description },
};

export default function ColleaguesRoute() {
  return <ColleaguesPage />;
}
