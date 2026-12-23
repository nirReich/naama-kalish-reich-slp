import { Box, Container, Link, Typography } from '@mui/material';
import UndoIcon from '@mui/icons-material/Undo';
import Doodle from '../Doodle/Doodle';
import styles from './AboutSection.module.css';
import useReveal from '../Reveal/useReveal';
import revealStyles from '../Reveal/Reveal.module.css';

export default function AboutSection({ t }) {
  const { ref, isVisible, reveal } = useReveal();
  const motionClass = `${revealStyles.reveal} ${isVisible ? revealStyles.visible : ''}`;

  return <Box ref={ref} onFocusCapture={reveal} component="section" className={`${styles.section} ${motionClass}`} id="about"><Doodle name="speech" className={styles.doodle} /><Container maxWidth={false} disableGutters>
    <Box className={styles.grid}>
      <Typography component="h2" className={styles.title}>{t('about.title1')}{' '}<br />{t('about.title2')}{' '}<br /><em>{t('about.titleAccent')}</em></Typography>
      <Box className={styles.copy}><Typography className={styles.lead}>{t('about.lead')}</Typography><Typography>{t('about.description')}</Typography><Link href="#contact" className={styles.link}>{t('about.link')}<UndoIcon className={styles.arrow} /></Link></Box>
    </Box>
  </Container></Box>;
}
