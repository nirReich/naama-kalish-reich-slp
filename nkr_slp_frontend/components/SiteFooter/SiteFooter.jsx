import { Box, Link } from '@mui/material';
import SocialLinks from '../SocialLinks/SocialLinks';
import LegalDialog, { LEGAL_DOCS } from '../LegalDialog/LegalDialog';
import DeveloperBadge from '../DeveloperBadge/DeveloperBadge';
import styles from './SiteFooter.module.css';

export default function SiteFooter({ t }) {
  return (
    <Box component="footer" className={styles.footer}>
      <div className={styles.details}>
        <img src="/assets/nkr-logo-icon-transparent.webp" alt="" className={styles.logo} />
        <span>© {t('brand')}</span>
        <span>{t('profession')}</span>
      </div>
      <SocialLinks label={t('socialLinks')} />
      <nav aria-label={t('legal.navLabel')} className={styles.legal}>
        {LEGAL_DOCS.map((doc) => <Link key={doc} href={`#${doc}`} className={styles.legalLink}>{t(`legal.${doc}.title`)}</Link>)}
      </nav>
      <DeveloperBadge />
      <LegalDialog t={t} />
    </Box>
  );
}
