import { Box, Typography } from '@mui/material';
import styles from './ServiceCard.module.css';
import useReveal from '../Reveal/useReveal';
import revealStyles from '../Reveal/Reveal.module.css';

export default function ServiceCard({ icon, title, description, href, revealDelay = 0 }) {
  const { ref, isVisible, reveal } = useReveal();
  const motionClass = `${revealStyles.reveal} ${isVisible ? revealStyles.visible : ''}`;

  return (
    <Box ref={ref} onFocus={reveal} component="a" href={href} style={{ '--reveal-delay': `${revealDelay}ms` }} className={`${styles.card} ${motionClass}`}>
      <Box className={styles.icon} aria-hidden="true">{icon}</Box>
      <Typography component="h3" className={styles.title}>{title}</Typography>
      <Typography className={styles.description}>{description}</Typography>
    </Box>
  );
}
