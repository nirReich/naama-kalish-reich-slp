import { Box, Typography } from '@mui/material';
import { BOOKING_ENABLED } from '../../app/features';
import Button from '../Button/Button';
import PhotoSlideshow from '../PhotoSlideshow/PhotoSlideshow';
import Doodle from '../Doodle/Doodle';
import styles from './ApproachSection.module.css';
import useReveal from '../Reveal/useReveal';
import revealStyles from '../Reveal/Reveal.module.css';

const PHOTOS = [
  { src: '/assets/therapy-bubbles-laughing.webp', position: 'center 10%' },
  { src: '/assets/therapy-lion.webp', position: 'center 20%' },
  { src: '/assets/therapy-doll-laughing.webp', position: 'center 10%' },
  { src: '/assets/therapy-banana.webp', position: 'center 20%' },
  { src: '/assets/therapy-bubbles-bottle.webp', position: 'center 35%' },
  { src: '/assets/therapy-doll-pretend.webp', position: 'center 20%' },
  { src: '/assets/therapy-doll-feeding.webp', position: 'center top' },
];

export default function ApproachSection({ t }) {
  const { ref, isVisible, reveal } = useReveal();
  const motionClass = `${revealStyles.reveal} ${isVisible ? revealStyles.visible : ''}`;

  return <Box ref={ref} onFocusCapture={reveal} component="section" className={`${styles.section} ${motionClass}`} id="approach">
    <Box className={styles.photo}><PhotoSlideshow photos={PHOTOS} label={t('approach.photoAlt')} pauseLabel={t('approach.pausePhotos')} playLabel={t('approach.playPhotos')} /></Box>
    <Box className={styles.copy}>
      <Doodle name="bubbles" className={styles.doodle} />
      <Typography component="h2" className={styles.title}>{t('approach.title1')}{' '}<br />{t('approach.title2')}{' '}<br /><em>{t('approach.titleAccent')}</em></Typography>
      <Typography className={styles.description}>{t('approach.description')}</Typography>
      <Button variant="blush" href={BOOKING_ENABLED ? '/booking' : '#contact'}>{t('approach.button')}</Button>
      <span className={styles.deco} aria-hidden="true">נ</span>
    </Box>
  </Box>;
}
