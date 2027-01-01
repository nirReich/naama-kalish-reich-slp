import { Box, Typography } from '@mui/material';
import Doodle from '../Doodle/Doodle';
import styles from './ColleagueService.module.css';
import useReveal from '../Reveal/useReveal';
import revealStyles from '../Reveal/Reveal.module.css';

export default function ColleagueService({ title, description, doodle, photos }) {
  const { ref, isVisible } = useReveal();
  const motionClass = `${revealStyles.reveal} ${isVisible ? revealStyles.visible : ''}`;

  return (
    <Box ref={ref} className={`${styles.row} ${motionClass}`}>
      <Doodle name={doodle} className={styles.doodle} />
      <Box className={styles.copy}>
        <Typography component="h2" className={styles.title}>{title}</Typography>
        <Typography className={styles.description}>{description}</Typography>
      </Box>
      <Box className={`${styles.photo} ${photos.length > 1 ? styles.collage : ''}`} style={photos.length === 1 ? { aspectRatio: photos[0].ratio, rotate: photos[0].tilt } : undefined}>
        {photos.map(({ src, alt, position }) => (
          <Box key={src} className={styles.frame}><img src={src} alt={alt} loading="lazy" style={{ objectPosition: position }} /></Box>
        ))}
      </Box>
    </Box>
  );
}
