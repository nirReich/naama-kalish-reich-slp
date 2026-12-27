import { useRef } from 'react';
import { Box, Link } from '@mui/material';
import SocialLinks from '../SocialLinks/SocialLinks';
import ContactDialog from '../ContactDialog/ContactDialog';
import LegalDialog, { LEGAL_DOCS } from '../LegalDialog/LegalDialog';
import DeveloperBadge from '../DeveloperBadge/DeveloperBadge';
import WhatsAppButton from '../WhatsAppButton/WhatsAppButton';
import styles from './SiteFooter.module.css';

export default function SiteFooter({ t, contactTopic, whatsappText = t('whatsapp.general') }) {
  const footerRef = useRef(null);

  return (
    <Box ref={footerRef} component="footer" className={styles.footer}>
      <div className={styles.details}>
        <img src="/assets/nkr-logo-icon-transparent.webp" alt="" className={styles.logo} />
        <span>© {t('brand')}</span>
        <span>{t('profession')}</span>
      </div>
      <SocialLinks label={t('footerSocialLinks')} whatsappText={whatsappText} />
      <nav aria-label={t('legal.navLabel')} className={styles.legal}>
        {LEGAL_DOCS.map((doc) => <Link key={doc} href={`#${doc}`} className={styles.legalLink}>{t(`legal.${doc}.title`)}</Link>)}
      </nav>
      <WhatsAppButton label={t('whatsappButton')} text={whatsappText} footerRef={footerRef} />
      <DeveloperBadge />
      <LegalDialog t={t} />
      <ContactDialog t={t} defaultTopic={contactTopic} />
    </Box>
  );
}
