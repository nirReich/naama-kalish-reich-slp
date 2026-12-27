import { useRef } from 'react';
import { Box, Link } from '@mui/material';
import { isEmailEnabled } from '../../app/features';
import SocialLinks from '../SocialLinks/SocialLinks';
import ContactDialog from '../ContactDialog/ContactDialog';
import LegalDialog, { LEGAL_DOCS } from '../LegalDialog/LegalDialog';
import DeveloperBadge from '../DeveloperBadge/DeveloperBadge';
import WhatsAppButton from '../WhatsAppButton/WhatsAppButton';
import styles from './SiteFooter.module.css';

export default function SiteFooter({ t, contactTopic }) {
  const footerRef = useRef(null);

  return (
    <Box ref={footerRef} component="footer" className={styles.footer}>
      <div className={styles.details}>
        <img src="/assets/nkr-logo-icon-transparent.webp" alt="" className={styles.logo} />
        <span>© {t('brand')}</span>
        <span>{t('profession')}</span>
      </div>
      <SocialLinks label={t('footerSocialLinks')} />
      <nav aria-label={t('legal.navLabel')} className={styles.legal}>
        {LEGAL_DOCS.map((doc) => <Link key={doc} href={`#${doc}`} className={styles.legalLink}>{t(`legal.${doc}.title`)}</Link>)}
      </nav>
      <WhatsAppButton label={t('whatsappButton')} footerRef={footerRef} />
      <DeveloperBadge />
      <LegalDialog t={t} />
      {isEmailEnabled && <ContactDialog t={t} defaultTopic={contactTopic} />}
    </Box>
  );
}
