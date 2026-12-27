import { Box, Link, Typography } from '@mui/material';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import site from '../../config/site.json';
import styles from './ContactDetails.module.css';

export default function ContactDetails({ t, language }) {
  const clinics = site.clinics.map((clinic) => ({
    id: clinic.id,
    street: clinic.street[language],
    city: clinic.city[language],
    embedMap: clinic.embedMap,
  }));
  const embedded = clinics.find((clinic) => clinic.embedMap);
  const mapQuery = (clinic) => encodeURIComponent(`${clinic.street} ${clinic.city}`);

  return <>
    <Box className={styles.details}>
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
    </Box>
  </>;
}
