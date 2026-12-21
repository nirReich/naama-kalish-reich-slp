'use client';

import { useEffect, useMemo, useState } from 'react';
import { Alert, Box, Button, Container, TextField, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import '../i18n';
import Header from '../../components/Header/Header';
import SiteFooter from '../../components/SiteFooter/SiteFooter';
import DeveloperBadge from '../../components/DeveloperBadge/DeveloperBadge';
import styles from './BookingPage.module.css';

const API_BASE = (process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3001/api/v1').replace(/\/$/, '');
const CALENDAR_TIME_ZONE = process.env.NEXT_PUBLIC_CALENDAR_TIME_ZONE || 'Asia/Jerusalem';
const RANGE_DAYS = 14;

function dateAtOffset(offset) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: CALENDAR_TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());
  const part = (type) => parts.find((entry) => entry.type === type)?.value;
  const date = new Date(Date.UTC(Number(part('year')), Number(part('month')) - 1, Number(part('day')) + offset));
  return date.toISOString().slice(0, 10);
}

function getDateInTimeZone(isoDateTime) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: CALENDAR_TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date(isoDateTime));
  const part = (type) => parts.find((entry) => entry.type === type)?.value;
  return `${part('year')}-${part('month')}-${part('day')}`;
}

function slotDurationMinutes(slot) {
  return Math.round((new Date(slot.endsAt).getTime() - new Date(slot.startsAt).getTime()) / 60_000);
}

function formatDate(isoDate, locale) {
  return new Intl.DateTimeFormat(locale, {
    timeZone: CALENDAR_TIME_ZONE,
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  }).format(new Date(`${isoDate}T12:00:00Z`));
}

function formatTime(isoDateTime, locale) {
  return new Intl.DateTimeFormat(locale, {
    timeZone: CALENDAR_TIME_ZONE,
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(isoDateTime));
}

export default function BookingPage() {
  const { t, i18n } = useTranslation();
  const [language, setLanguage] = useState('he');
  const [rangeIndex, setRangeIndex] = useState(0);
  const [slots, setSlots] = useState([]);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [loadingSlots, setLoadingSlots] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const [bookingStatus, setBookingStatus] = useState('');
  const locale = language === 'he' ? 'he-IL' : 'en-US';

  useEffect(() => {
    const savedLanguage = window.localStorage.getItem('site-language');
    const initialLanguage = savedLanguage === 'en' || savedLanguage === 'he' ? savedLanguage : 'he';
    setLanguage(initialLanguage);
    i18n.changeLanguage(initialLanguage);
  }, [i18n]);

  useEffect(() => {
    const isHebrew = language === 'he';
    document.documentElement.lang = language;
    document.documentElement.dir = isHebrew ? 'rtl' : 'ltr';
  }, [language]);

  useEffect(() => {
    const controller = new AbortController();
    const startDate = dateAtOffset(rangeIndex * RANGE_DAYS);
    const endDate = dateAtOffset(rangeIndex * RANGE_DAYS + RANGE_DAYS - 1);

    setLoadingSlots(true);
    setLoadError(false);
    setSelectedSlot(null);

    fetch(`${API_BASE}/appointments/availability?startDate=${startDate}&endDate=${endDate}`, {
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) throw new Error('Availability request failed');
        return response.json();
      })
      .then((availableSlots) => {
        if (!Array.isArray(availableSlots)) throw new Error('Invalid availability response');
        setSlots(availableSlots);
        const firstAvailableDate = availableSlots[0] ? getDateInTimeZone(availableSlots[0].startsAt) : '';
        setSelectedDate((current) => availableSlots.some((slot) => getDateInTimeZone(slot.startsAt) === current)
          ? current
          : firstAvailableDate);
      })
      .catch((error) => {
        if (error.name !== 'AbortError') {
          setSlots([]);
          setSelectedDate('');
          setLoadError(true);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoadingSlots(false);
      });

    return () => controller.abort();
  }, [rangeIndex, reloadKey]);

  const dates = useMemo(() => Array.from({ length: RANGE_DAYS }, (_, index) => dateAtOffset(rangeIndex * RANGE_DAYS + index)), [rangeIndex]);
  const slotsByDate = useMemo(() => slots.reduce((groups, slot) => {
    const date = getDateInTimeZone(slot.startsAt);
    groups[date] = [...(groups[date] || []), slot];
    return groups;
  }, {}), [slots]);
  const daySlots = slotsByDate[selectedDate] || [];
  const displayedSlot = selectedSlot || slots[0];

  const handleLanguageChange = (nextLanguage) => {
    setLanguage(nextLanguage);
    window.localStorage.setItem('site-language', nextLanguage);
    i18n.changeLanguage(nextLanguage);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!selectedSlot) return;

    const formData = new FormData(event.currentTarget);
    setSubmitting(true);
    setSubmitError(false);
    try {
      const response = await fetch(`${API_BASE}/appointments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          patientName: formData.get('patientName'),
          patientEmail: formData.get('patientEmail'),
          patientPhone: formData.get('patientPhone') || null,
          startsAt: selectedSlot.startsAt,
          durationMinutes: slotDurationMinutes(selectedSlot),
        }),
      });
      if (!response.ok) throw new Error('Appointment request failed');
      const booking = await response.json();
      setBookingStatus(booking.status);
    } catch {
      setSubmitError(true);
      setSelectedSlot(null);
      setReloadKey((key) => key + 1);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Box className={`${styles.site} ${language === 'he' ? 'rtl' : 'ltr'}`}>
      <a href="#main" className="skip-link">{t('skipToContent')}</a>
      <Header language={language} onLanguageChange={handleLanguageChange} t={t} bookingPage />
      <Box component="main" id="main" className={styles.main}>
        <Container maxWidth={false} disableGutters className={styles.container}>
          <Box className={styles.intro}>
            <Typography className={styles.eyebrow}>{t('booking.eyebrow')}</Typography>
            <Typography component="h1" className={styles.title}>{t('booking.title')}</Typography>
            <Typography className={styles.description}>{t('booking.description')}</Typography>
            {displayedSlot && <Typography className={styles.duration}>{t('booking.duration', { minutes: slotDurationMinutes(displayedSlot) })}</Typography>}
          </Box>

          {bookingStatus ? (
            <Box className={styles.success} role="status">
              <Typography component="h2" className={styles.formTitle}>
                {bookingStatus === 'CONFIRMED' ? t('booking.confirmedTitle') : t('booking.pendingTitle')}
              </Typography>
              <Typography>
                {bookingStatus === 'CONFIRMED' ? t('booking.confirmedMessage') : t('booking.pendingMessage')}
              </Typography>
              {selectedSlot && <Typography className={styles.successTime}>
                {formatDate(getDateInTimeZone(selectedSlot.startsAt), locale)} · {formatTime(selectedSlot.startsAt, locale)}
              </Typography>}
              <Button component="a" href="/" className={styles.secondaryButton}>{t('booking.backHome')}</Button>
            </Box>
          ) : (
            <Box className={styles.bookingGrid}>
              <Box className={styles.availability}>
                <Box className={styles.rangeHeader}>
                  <Typography component="h2" className={styles.formTitle}>{t('booking.rangeLabel')}</Typography>
                  <Button className={styles.rangeButton} onClick={() => setRangeIndex((index) => index + 1)} disabled={loadingSlots}>
                    {t('booking.nextRange')}
                  </Button>
                </Box>

                {loadingSlots ? <Typography className={styles.statusText}>{t('booking.loading')}</Typography> : null}
                {loadError ? <Alert severity="error">{t('booking.loadError')}</Alert> : null}
                {!loadingSlots && !loadError && slots.length === 0 ? <Alert severity="info">{t('booking.noSlots')}</Alert> : null}

                {!loadingSlots && !loadError && slots.length > 0 && <>
                  <Box className={styles.dateGrid} aria-label={t('booking.rangeLabel')}>
                    {dates.map((date) => {
                      const count = slotsByDate[date]?.length || 0;
                      return <Button
                        key={date}
                        className={`${styles.dateButton} ${date === selectedDate ? styles.dateSelected : ''}`}
                        aria-pressed={date === selectedDate}
                        disabled={count === 0}
                        onClick={() => { setSelectedDate(date); setSelectedSlot(null); }}
                      >
                        <span>{formatDate(date, locale)}</span>
                        <small>{count > 0 ? count : '—'}</small>
                      </Button>;
                    })}
                  </Box>
                  <Typography className={styles.chooseDate}>{t('booking.chooseDate')}</Typography>
                  <Box className={styles.timeGrid}>
                    {daySlots.map((slot) => <Button
                      key={slot.startsAt}
                      className={`${styles.timeButton} ${selectedSlot?.startsAt === slot.startsAt ? styles.timeSelected : ''}`}
                      aria-pressed={selectedSlot?.startsAt === slot.startsAt}
                      onClick={() => setSelectedSlot(slot)}
                    >{formatTime(slot.startsAt, locale)}</Button>)}
                  </Box>
                </>}
              </Box>

              <Box component="form" className={styles.form} onSubmit={handleSubmit}>
                <Typography component="h2" className={styles.formTitle}>{t('booking.formTitle')}</Typography>
                {selectedSlot && <Typography className={styles.selectedTime}>
                  {t('booking.selectedTime')}: {formatDate(getDateInTimeZone(selectedSlot.startsAt), locale)} · {formatTime(selectedSlot.startsAt, locale)}
                </Typography>}
                <TextField name="patientName" label={t('booking.name')} required fullWidth autoComplete="name" inputProps={{ maxLength: 120 }} />
                <TextField name="patientEmail" label={t('booking.email')} type="email" required fullWidth autoComplete="email" inputProps={{ maxLength: 254 }} />
                <TextField name="patientPhone" label={t('booking.phone')} type="tel" fullWidth autoComplete="tel" inputProps={{ maxLength: 40 }} />
                {submitError && <Alert severity="error">{t('booking.submitError')}</Alert>}
                <Typography className={styles.privacy}>{t('booking.privacy')}</Typography>
                <Button type="submit" className={styles.submitButton} disabled={!selectedSlot || submitting}>
                  {submitting ? t('booking.submitting') : t('booking.submit')}
                </Button>
                {!selectedSlot && <Typography className={styles.selectSlot}>{t('booking.selectSlot')}</Typography>}
              </Box>
            </Box>
          )}
        </Container>
      </Box>
      <SiteFooter t={t} homeHref="/#home" />
      <DeveloperBadge />
    </Box>
  );
}
