'use client';

import { useEffect, useState } from 'react';
import { Box, Dialog, DialogContent, DialogTitle, IconButton, Link, Typography } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { isEmailEnabled } from '../../app/features';
import site from '../../config/site.json';
import styles from './LegalDialog.module.css';

export const LEGAL_DOCS = ['accessibility', 'privacy', 'terms'];

const contactValues = { phone: site.phone.display, email: site.email };

function docFromHash() {
  const hash = window.location.hash.slice(1);
  return LEGAL_DOCS.includes(hash) ? hash : null;
}

export default function LegalDialog({ t }) {
  const [doc, setDoc] = useState(null);

  useEffect(() => {
    const sync = () => setDoc(docFromHash());
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  const close = () => {
    setDoc(null);
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
  };

  const sections = doc ? t(`legal.${doc}.sections`, { returnObjects: true, ...contactValues, formDelivery: t(`legal.formDelivery.${isEmailEnabled ? 'email' : 'whatsapp'}`) }) : [];

  return (
    <Dialog open={Boolean(doc)} onClose={close} scroll="paper" maxWidth="md" fullWidth aria-labelledby="legal-dialog-title" className={styles.dialog}>
      {doc && <>
        <DialogTitle component="h2" id="legal-dialog-title" className={styles.title}>
          {t(`legal.${doc}.title`)}
          <IconButton onClick={close} aria-label={t('legal.close')} className={styles.close}><CloseIcon /></IconButton>
        </DialogTitle>
        <DialogContent dividers className={styles.content}>
          <Typography className={styles.updated}>{t('legal.updated', { date: t(`legal.${doc}.updatedDate`) })}</Typography>
          {sections.map((section) => (
            <Box component="section" key={section.heading} className={styles.section}>
              <Typography component="h3" className={styles.heading}>{section.heading}</Typography>
              {section.paragraphs?.map((paragraph) => <Typography key={paragraph} className={styles.paragraph}>{paragraph}</Typography>)}
              {section.items && <ul className={styles.list}>{section.items.map((item) => <li key={item}>{item}</li>)}</ul>}
            </Box>
          ))}
          <Box component="section" className={`${styles.section} ${styles.contact}`}>
            <Typography component="h3" className={styles.heading}>{t('legal.contactTitle')}</Typography>
            <Typography className={styles.paragraph}>{t('brand')}, {t('profession')}</Typography>
            <Typography className={styles.paragraph}>
              {t('legal.phoneLabel')}: <Link href={`tel:${site.phone.tel}`} className={styles.link} dir="ltr">{site.phone.display}</Link>
            </Typography>
            <Typography className={styles.paragraph}>
              {t('legal.emailLabel')}: <Link href={`mailto:${site.email}`} className={styles.link}>{site.email}</Link>
            </Typography>
          </Box>
        </DialogContent>
      </>}
    </Dialog>
  );
}
