import { Box, Container, Link, Typography } from '@mui/material';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import { isEmailEnabled } from '../../app/features';
import site from '../../config/site.json';
import Button from '../Button/Button';
import Doodle from '../Doodle/Doodle';
import styles from './ContactSection.module.css';
import useReveal from '../Reveal/useReveal';
import revealStyles from '../Reveal/Reveal.module.css';

export default function ContactSection({ t, language }) {
  const { ref, isVisible, reveal } = useReveal();
  const motionClass = `${revealStyles.reveal} ${isVisible ? revealStyles.visible : ''}`;
  const clinics = site.clinics.map((clinic) => ({
    id: clinic.id,
    street: clinic.street[language],
    city: clinic.city[language],
    embedMap: clinic.embedMap,
  }));
  const embedded = clinics.find((clinic) => clinic.embedMap);
  const mapQuery = (clinic) => encodeURIComponent(`${clinic.street} ${clinic.city}`);

  return <Box ref={ref} onFocusCapture={reveal} component="section" className={`${styles.section} ${motionClass}`} id="contact"><Doodle name="plane" className={styles.doodle} /><Container maxWidth={false} disableGutters>
    <Box className={styles.grid}><Box>
      <Typography component="h2" className={styles.title}>{t('contact.title1')}{' '}<br />{t('contact.title2')}{' '}<br /><em>{t('contact.titleAccent')}</em></Typography>
      <Typography className={styles.lead}>{t('contact.description')}</Typography>
      {isEmailEnabled && <Button href="#contact-form" className={styles.formButton}>{t('contact.formButton')}</Button>}
    </Box><Box className={styles.details}>
      <Box><Typography className={`${styles.label} ${styles.iconLabel}`}><PhoneOutlinedIcon className={styles.detailIcon} aria-hidden="true" />{t('contact.phoneLabel')}</Typography>
      <Link className={styles.phone} href={`tel:${site.phone.tel}`}>{site.phone.display}</Link></Box>
      <Box><Typography className={`${styles.label} ${styles.iconLabel}`}><LocationOnOutlinedIcon className={styles.detailIcon} aria-hidden="true" />{t('contact.locationLabel')}</Typography>
      <Box className={styles.locations}>
        {clinics.map((clinic) => <Box key={clinic.id} className={styles.location}>
          <Typography className={styles.address}>{clinic.street}{' '}<br />{clinic.city}</Typography>
          <Link className={styles.map} href={`https://maps.google.com/?q=${mapQuery(clinic)}`} aria-label={`${t('contact.map')}: ${clinic.street}`} target="_blank" rel="noreferrer">{t('contact.map')}</Link>
        </Box>)}
      </Box></Box>
      <img src="/assets/nkr-logo-icon-transparent.webp" alt="" className={styles.logo} />
    </Box><Box className={styles.mapColumn}>
      <Box className={styles.mapFrame}>
        {embedded && <iframe title={`${t('contact.map')}: ${embedded.street}`} src={`https://maps.google.com/maps?q=${mapQuery(embedded)}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />}
      </Box>
    </Box></Box>
  </Container></Box>;
}
