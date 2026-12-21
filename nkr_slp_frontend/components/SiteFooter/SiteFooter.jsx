import { Box, Link } from '@mui/material';
import SocialLinks from '../SocialLinks/SocialLinks';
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
    </Box>
  );
}
