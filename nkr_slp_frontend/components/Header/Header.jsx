'use client';

import { useEffect, useRef, useState } from 'react';
import { AppBar, Box, Button, IconButton, Link, Toolbar } from '@mui/material';
import { BOOKING_ENABLED } from '../../app/features';
import SocialLinks from '../SocialLinks/SocialLinks';
import styles from './Header.module.css';

export default function Header({ language, onLanguageChange, t, subPage = false, whatsappText = t('whatsapp.general') }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const toggleRef = useRef(null);
  const isHebrew = language === 'he';

  useEffect(() => {
    if (!menuOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      toggleRef.current?.focus();
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  return (
    <AppBar position="static" elevation={0} color="transparent" className={styles.header}>
      <Toolbar className={styles.inner}>
        <Link href="/" className={styles.brand} aria-label={t('brand')} onClick={closeMenu}>
          <img src="/assets/nkr-logo-icon-transparent.webp" alt={t('brand')} />
        </Link>
        <IconButton ref={toggleRef} className={styles.menuToggle} onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? t('closeMenu') : t('openMenu')} aria-expanded={menuOpen}>
          {menuOpen ? '×' : '☰'}
        </IconButton>
        <Box component="nav" className={`${styles.nav} ${menuOpen ? styles.open : ''}`} aria-label={t('mainNavigation')}>
          <Link href={subPage ? '/#about' : '#about'} onClick={closeMenu}>{t('nav.about')}</Link>
          <Link href={subPage ? '/#services' : '#services'} onClick={closeMenu}>{t('nav.services')}</Link>
          <Link href={subPage ? '/#approach' : '#approach'} onClick={closeMenu}>{t('nav.approach')}</Link>
          <Link href="/colleagues" onClick={closeMenu}>{t('nav.colleagues')}</Link>
          <Link href={subPage ? '/#contact' : '#contact'} className={styles.cta} onClick={closeMenu}>{t('nav.contact')}</Link>
          {BOOKING_ENABLED && <Link href="/booking" onClick={closeMenu}>{t('nav.book')}</Link>}
        </Box>
        <Button className={styles.languageButton} onClick={() => onLanguageChange(isHebrew ? 'en' : 'he')}>{isHebrew ? 'EN' : 'עב'}</Button>
        <Box className={styles.social}><SocialLinks label={t('socialLinks')} whatsappText={whatsappText} /></Box>
      </Toolbar>
    </AppBar>
  );
}
