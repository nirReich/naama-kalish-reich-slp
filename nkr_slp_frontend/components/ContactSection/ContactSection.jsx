import { Box, Container, Link, Typography } from '@mui/material';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import styles from './ContactSection.module.css';
import useReveal from '../Reveal/useReveal';
import revealStyles from '../Reveal/Reveal.module.css';

export default function ContactSection({ t }) {
  const { ref, isVisible, reveal } = useReveal();
  const motionClass = `${revealStyles.reveal} ${isVisible ? revealStyles.visible : ''}`;
  const telAvivAddress = `${t('contact.address1')} ${t('contact.address2')}`;
  const raananaAddress = `${t('contact.address3')} ${t('contact.address4')}`;

  return <Box ref={ref} onFocusCapture={reveal} component="section" className={`${styles.section} ${motionClass}`} id="contact"><Container maxWidth={false} disableGutters>
    <Box className={styles.grid}><Box>
      <Typography component="h2" className={styles.title}>{t('contact.title1')}<br />{t('contact.title2')}<br /><em>{t('contact.titleAccent')}</em></Typography>
      <Typography className={styles.lead}>{t('contact.description')}</Typography>
    </Box><Box className={styles.details}>
      <Typography className={`${styles.label} ${styles.iconLabel}`}><PhoneOutlinedIcon className={styles.detailIcon} aria-hidden="true" />{t('contact.phoneLabel')}</Typography>
      <Link className={styles.phone} href="tel:+972502255125">050-225-5125</Link>
      <Typography className={`${styles.label} ${styles.addressLabel} ${styles.iconLabel}`}><LocationOnOutlinedIcon className={styles.detailIcon} aria-hidden="true" />{t('contact.locationLabel')}</Typography>
      <Box className={styles.locations}>
        <Box className={styles.location}>
          <Typography className={styles.address}>{t('contact.address1')}<br />{t('contact.address2')}</Typography>
          <Link className={styles.map} href={`https://maps.google.com/?q=${encodeURIComponent(telAvivAddress)}`} aria-label={`${t('contact.map')} — ${t('contact.address1')}`} target="_blank" rel="noreferrer">{t('contact.map')}</Link>
        </Box>
        <Box className={styles.location}>
          <Typography className={styles.address}>{t('contact.address3')}<br />{t('contact.address4')}</Typography>
          <Link className={styles.map} href={`https://maps.google.com/?q=${encodeURIComponent(raananaAddress)}`} aria-label={`${t('contact.map')} — ${t('contact.address3')}`} target="_blank" rel="noreferrer">{t('contact.map')}</Link>
        </Box>
      </Box>
    </Box><Box className={styles.mapColumn}>
      <Box className={styles.mapFrame}>
        <iframe title={`${t('contact.map')} — ${t('contact.address3')}`} src={`https://maps.google.com/maps?q=${encodeURIComponent(raananaAddress)}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </Box>
    </Box></Box>
  </Container></Box>;
}
