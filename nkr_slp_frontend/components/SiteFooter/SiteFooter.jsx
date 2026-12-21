import { Box, Link } from '@mui/material';
import SocialLinks from '../SocialLinks/SocialLinks';
import LegalDialog, { LEGAL_DOCS } from '../LegalDialog/LegalDialog';
import styles from './SiteFooter.module.css';

export default function SiteFooter({ t, homeHref = '#home' }) {
  return (
    <Box component="footer" className={styles.footer}>
      <div className={styles.details}>
        <span>© {t('brand')}</span>
        <span>{t('profession')}</span>
      </div>
      <SocialLinks label={t('socialLinks')} />
      <Link href={homeHref} aria-label={`NKR – ${t('backToTop')}`} className={styles.homeLink}>NKR</Link>
      <nav aria-label={t('legal.navLabel')} className={styles.legal}>
        {LEGAL_DOCS.map((doc) => <Link key={doc} href={`#${doc}`} className={styles.legalLink}>{t(`legal.${doc}.title`)}</Link>)}
      </nav>
      <LegalDialog t={t} />
    </Box>
  );
}
