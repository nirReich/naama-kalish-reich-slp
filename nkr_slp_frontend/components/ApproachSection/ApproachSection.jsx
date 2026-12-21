import { Box, Button, Typography } from '@mui/material';
import { BOOKING_ENABLED } from '../../app/features';
import styles from './ApproachSection.module.css';
import useReveal from '../Reveal/useReveal';
import revealStyles from '../Reveal/Reveal.module.css';

export default function ApproachSection({ t }) {
  const { ref, isVisible, reveal } = useReveal();
  const motionClass = `${revealStyles.reveal} ${isVisible ? revealStyles.visible : ''}`;

  return <Box ref={ref} onFocusCapture={reveal} component="section" className={`${styles.section} ${motionClass}`} id="approach">
    <Box className={styles.photo}><img src="/assets/therapy-session.png" alt={t('approach.photoAlt')} /></Box>
    <Box className={styles.copy}>
      <Typography component="h2" className={styles.title}>{t('approach.title1')}{' '}<br />{t('approach.title2')}{' '}<br /><em>{t('approach.titleAccent')}</em></Typography>
      <Typography className={styles.description}>{t('approach.description')}</Typography>
      <Button component="a" href={BOOKING_ENABLED ? '/booking' : '#contact'} className={styles.button}>{t('approach.button')}</Button>
      <span className={styles.deco} aria-hidden="true">נ</span>
    </Box>
  </Box>;
}
