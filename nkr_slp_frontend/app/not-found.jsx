'use client';

import { useEffect, useRef, useState } from 'react';
import { Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import './i18n';
import Button from '../components/Button/Button';
import styles from './not-found.module.css';

export default function NotFound() {
  const { t, i18n } = useTranslation();
  const [language, setLanguage] = useState('he');
  const [textHeight, setTextHeight] = useState(null);
  const textRef = useRef(null);

  useEffect(() => {
    const savedLanguage = window.localStorage.getItem('site-language');
    const initialLanguage = savedLanguage === 'en' || savedLanguage === 'he' ? savedLanguage : 'he';
    setLanguage(initialLanguage);
    i18n.changeLanguage(initialLanguage);
  }, [i18n]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'he' ? 'rtl' : 'ltr';
  }, [language]);

  useEffect(() => {
    const text = textRef.current;
    if (!text || typeof ResizeObserver === 'undefined') return undefined;
    const observer = new ResizeObserver(() => setTextHeight(text.offsetHeight));
    observer.observe(text);
    return () => observer.disconnect();
  }, []);

  return (
    <Box
      component="main"
      className={`${styles.page} ${language === 'he' ? 'rtl' : 'ltr'}`}
      style={textHeight ? { '--logo-height': `${textHeight}px` } : undefined}
    >
      <Box ref={textRef} className={styles.text}>
        <Typography component="h1" className={styles.title}>{t('notFound.title')}</Typography>
        <Typography className={styles.description}>{t('notFound.description')}</Typography>
        <Button href="/" className={styles.button}>{t('notFound.home')}</Button>
      </Box>
      <img src="/assets/nkr-logo-full.webp" alt={t('brand')} className={styles.logo} />
    </Box>
  );
}
