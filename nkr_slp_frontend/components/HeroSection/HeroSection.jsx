import { Box, Typography } from '@mui/material';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import { BOOKING_ENABLED } from '../../app/features';
import Button from '../Button/Button';
import Doodle from '../Doodle/Doodle';
import styles from './HeroSection.module.css';

export default function HeroSection({ t }) {
  return (
    <Box component="section" className={styles.hero} id="home">
      <Doodle name="squiggle" className={styles.doodle} />
      <Box className={styles.copy}>
        <Typography component="h1" className={styles.title}><img src="/assets/nkr-logo-text-transparent.webp" alt={`${t('brand')}, ${t('profession')}`} /></Typography>
        <Typography className={styles.text}>{t('hero.description')}</Typography>
        <Box className={styles.actions}>
          <Button href={BOOKING_ENABLED ? '/booking' : '#contact'} className={styles.button}>{t('hero.primary')}</Button>
        </Box>
      </Box>
      <Box className={styles.visual}>
        <img src="/assets/naama-cutout.webp" alt={t('hero.portraitAlt')} width={692} height={882} className={styles.portrait} />
        <Box className={styles.stamp}><span>{t('hero.stampTop')}</span><FavoriteBorderIcon className={styles.stampIcon} /><span>{t('hero.stampBottom')}</span></Box>
      </Box>
    </Box>
  );
}
