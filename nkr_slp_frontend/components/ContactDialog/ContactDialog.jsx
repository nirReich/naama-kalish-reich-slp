'use client';

import { useEffect, useState } from 'react';
import { Alert, Box, Dialog, DialogContent, DialogTitle, IconButton, Link, Typography } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import DOMPurify from 'dompurify';
import { isEmailEnabled } from '../../app/features';
import Button from '../Button/Button';
import WhatsAppForm from './WhatsAppForm';
import styles from './ContactDialog.module.css';

const HASH = '#contact-form';
const TOPICS = ['intro', 'language', 'speech', 'voice', 'oral', 'colleagues', 'other'];

const toPlainText = (value) => DOMPurify.sanitize(value, { ALLOWED_TAGS: [], RETURN_DOM: true }).textContent;

export default function ContactDialog({ t, defaultTopic = 'intro' }) {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState('idle');

  useEffect(() => {
    const sync = () => {
      const isOpen = window.location.hash === HASH;
      setOpen(isOpen);
      if (isOpen) setStatus('idle');
    };
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  const close = () => {
    setOpen(false);
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
  };

  const submit = async (event) => {
    event.preventDefault();
    const values = Object.fromEntries(
      [...new FormData(event.currentTarget)].map(([key, value]) => [key, toPlainText(value)]),
    );
    setStatus('sending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      setStatus(response.ok ? 'sent' : 'error');
    } catch {
      setStatus('error');
    }
  };

  return (
    <Dialog
      open={open}
      onClose={(_, reason) => reason !== 'backdropClick' && close()}
      scroll="paper"
      maxWidth="sm"
      fullWidth
      aria-labelledby="contact-dialog-title"
      className={styles.dialog}
    >
      <DialogTitle component="h2" id="contact-dialog-title" className={styles.title}>
        {t('contactForm.title')}
        <IconButton onClick={close} aria-label={t('contactForm.close')} className={styles.close}><CloseIcon /></IconButton>
      </DialogTitle>
      <DialogContent dividers className={styles.content}>
        {!isEmailEnabled && <WhatsAppForm t={t} topics={TOPICS} defaultTopic={defaultTopic} />}
        {isEmailEnabled && (status === 'sent' ? (
          <Box role="status" className={styles.success}>
            <Typography component="h3" className={styles.successTitle}>{t('contactForm.successTitle')}</Typography>
            <Typography className={styles.text}>{t('contactForm.successMessage')}</Typography>
            <Button variant="solid" onClick={close}>{t('contactForm.done')}</Button>
          </Box>
        ) : (
          <form onSubmit={submit} className={styles.form}>
            <label className={styles.field}>
              <span>{t('contactForm.firstName')}</span>
              <input name="firstName" required maxLength={60} autoComplete="given-name" />
            </label>
            <label className={styles.field}>
              <span>{t('contactForm.lastName')}</span>
              <input name="lastName" required maxLength={60} autoComplete="family-name" />
            </label>
            <label className={styles.field}>
              <span>{t('contactForm.phone')}</span>
              <input name="phone" type="tel" dir="ltr" required pattern="[0-9 +\(\)\-]{9,20}" title={t('contactForm.phoneHint')} autoComplete="tel" />
            </label>
            <label className={styles.field}>
              <span>{t('contactForm.email')} <small>{t('contactForm.optional')}</small></span>
              <input name="email" type="email" dir="ltr" maxLength={254} autoComplete="email" />
            </label>
            <label className={`${styles.field} ${styles.wide}`}>
              <span>{t('contactForm.topic')}</span>
              <select name="topic" defaultValue={defaultTopic}>
                {TOPICS.map((topic) => <option key={topic} value={topic}>{t(`contactForm.topics.${topic}`)}</option>)}
              </select>
            </label>
            <label className={`${styles.field} ${styles.wide}`}>
              <span>{t('contactForm.message')}</span>
              <textarea name="message" required maxLength={2000} rows={4} placeholder={t('contactForm.messagePlaceholder')} />
            </label>
            <input name="website" className={styles.trap} tabIndex={-1} autoComplete="off" aria-hidden="true" />
            {status === 'error' && <Alert severity="error" className={styles.wide}>{t('contactForm.error')}</Alert>}
            <Button type="submit" variant="solid" disabled={status === 'sending'} className={styles.submit}>
              {status === 'sending' ? t('contactForm.sending') : t('contactForm.submit')}
            </Button>
            <Typography className={`${styles.text} ${styles.wide}`}>
              {t('contactForm.privacy')}{' '}
              <Link href="/#privacy" target="_blank" className={styles.link}>{t('contactForm.privacyLink')}</Link>
            </Typography>
          </form>
        ))}
      </DialogContent>
    </Dialog>
  );
}
