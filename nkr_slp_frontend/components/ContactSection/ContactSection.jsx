import { Box, Container, Typography } from '@mui/material';
import { isEmailEnabled } from '../../app/features';
import Button from '../Button/Button';
import ContactDetails from '../ContactDetails/ContactDetails';
import Doodle from '../Doodle/Doodle';
import styles from './ContactSection.module.css';
import useReveal from '../Reveal/useReveal';
import revealStyles from '../Reveal/Reveal.module.css';

export default function ContactSection({ t, language }) {
  const { ref, isVisible, reveal } = useReveal();
  const motionClass = `${revealStyles.reveal} ${isVisible ? revealStyles.visible : ''}`;

  return <Box ref={ref} onFocusCapture={reveal} component="section" className={`${styles.section} ${motionClass}`} id="contact"><Doodle name="plane" className={styles.doodle} /><Container maxWidth={false} disableGutters>
    <Box className={styles.grid}><Box>
      <Typography component="h2" className={styles.title}>{t('contact.title1')}{' '}<br />{t('contact.title2')}{' '}<br /><em>{t('contact.titleAccent')}</em></Typography>
      <Typography className={styles.lead}>{t('contact.description')}</Typography>
      {isEmailEnabled && <Button href="#contact-form" className={styles.formButton}>{t('contact.formButton')}</Button>}
    </Box><ContactDetails t={t} language={language} /></Box>
  </Container></Box>;
}
