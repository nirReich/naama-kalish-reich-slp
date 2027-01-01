'use client';

import { useEffect, useState } from 'react';
import { Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import '../i18n';
import { isEmailEnabled } from '../features';
import useDocumentTitle from '../useDocumentTitle';
import Button from '../../components/Button/Button';
import ColleagueService from '../../components/ColleagueService/ColleagueService';
import ContactDetails from '../../components/ContactDetails/ContactDetails';
import Doodle from '../../components/Doodle/Doodle';
import Header from '../../components/Header/Header';
import SiteFooter from '../../components/SiteFooter/SiteFooter';
import styles from './ColleaguesPage.module.css';

const SERVICES = [
  { id: 'consultation', doodle: 'speech', photos: [{ src: '/assets/colleagues-consultation.webp', position: 'center 22%', ratio: '1 / 1', tilt: '-3deg' }] },
  {
    id: 'training',
    doodle: 'waves',
    photos: [
      { src: '/assets/colleagues-training.webp', position: '68% center' },
      { src: '/assets/colleagues-training-table.webp', position: '20% center', altKey: 'tablePhotoAlt' },
      { src: '/assets/colleagues-training-slide.webp', position: '10% center', altKey: 'slidePhotoAlt' },
    ],
  },
  { id: 'workshops', doodle: 'bubbles', photos: [{ src: '/assets/colleagues-workshops.webp', position: 'center 60%' }] },
];

export default function ColleaguesPage() {
  const { t, i18n } = useTranslation();
  const [language, setLanguage] = useState('he');
  const isHebrew = language === 'he';

  useEffect(() => {
    const saved = window.localStorage.getItem('site-language');
    if (saved === 'he' || saved === 'en') {
      setLanguage(saved);
      i18n.changeLanguage(saved);
    }
  }, [i18n]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = isHebrew ? 'rtl' : 'ltr';
  }, [language, isHebrew]);

  useDocumentTitle(t('colleagues.pageTitle'));

  const changeLanguage = (nextLanguage) => {
    setLanguage(nextLanguage);
    window.localStorage.setItem('site-language', nextLanguage);
    i18n.changeLanguage(nextLanguage);
  };

  return (
    <Box className={isHebrew ? 'site rtl' : 'site ltr'}>
      <a href="#main" className="skip-link">{t('skipToContent')}</a>
      <Header language={language} onLanguageChange={changeLanguage} t={t} subPage whatsappText={t('whatsapp.colleagues')} />
      <Box component="main" id="main">
        <Box component="section" className={styles.hero}>
          <Doodle name="squiggle" className={styles.heroDoodle} />
          <Typography component="h1" className={styles.title}>{t('colleagues.title')}{' '}<br /><em>{t('colleagues.titleAccent')}</em></Typography>
          <Box className={styles.intro}>
            <Typography className={styles.text}>{t('colleagues.description')}</Typography>
            <Button href={isEmailEnabled ? '#contact-form' : '#contact'}>{t('colleagues.primary')}</Button>
          </Box>
        </Box>
        <Box className={styles.services}>
          {SERVICES.map(({ id, doodle, photos }) => <ColleagueService
            key={id}
            title={t(`colleagues.services.${id}.title`)}
            description={t(`colleagues.services.${id}.description`)}
            doodle={doodle}
            photos={photos.map(({ altKey = 'photoAlt', ...photo }) => ({ ...photo, alt: t(`colleagues.services.${id}.${altKey}`) }))}
          />)}
        </Box>
        <Box component="section" id="contact" className={styles.closing}>
          <Doodle name="plane" className={styles.closingDoodle} />
          <Box>
            <Typography component="h2" className={styles.title}>{t('colleagues.closing.title')}{' '}<em>{t('colleagues.closing.titleAccent')}</em></Typography>
            <Typography className={styles.text}>{t('colleagues.closing.description')}</Typography>
            <Button variant="blush" href="#contact-form">{t('colleagues.closing.button')}</Button>
          </Box>
          <ContactDetails t={t} language={language} />
        </Box>
      </Box>
      <SiteFooter t={t} contactTopic="colleaguesTraining" whatsappText={t('whatsapp.colleagues')} />
    </Box>
  );
}
