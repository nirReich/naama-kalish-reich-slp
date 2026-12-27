import { Link, Typography } from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { whatsappUrl } from '../../app/whatsapp';
import site from '../../config/site.json';
import Button from '../Button/Button';
import styles from './ContactDialog.module.css';

export default function WhatsAppForm({ t, topics, defaultTopic }) {
  const submit = (event) => {
    event.preventDefault();
    const { name, topic, message } = Object.fromEntries(new FormData(event.currentTarget));
    const text = [
      t('whatsappForm.greeting'),
      `${t('whatsappForm.name')}: ${name.trim()}`,
      `${t('whatsappForm.topic')}: ${t(`contactForm.topics.${topic}`)}`,
      message.trim(),
    ].join('\n');
    window.open(whatsappUrl(text), '_blank', 'noopener,noreferrer');
  };

  return (
    <form onSubmit={submit} className={styles.form}>
      <Typography className={`${styles.text} ${styles.wide}`}>{t('whatsappForm.intro')}</Typography>
      <label className={`${styles.field} ${styles.wide}`}>
        <span>{t('whatsappForm.name')}</span>
        <input name="name" required maxLength={120} pattern=".*\S.*" autoComplete="name" />
      </label>
      <label className={`${styles.field} ${styles.wide}`}>
        <span>{t('contactForm.topic')}</span>
        <select name="topic" defaultValue={defaultTopic}>
          {topics.map((topic) => <option key={topic} value={topic}>{t(`contactForm.topics.${topic}`)}</option>)}
        </select>
      </label>
      <label className={`${styles.field} ${styles.wide}`}>
        <span>{t('contactForm.message')}</span>
        <textarea name="message" required maxLength={500} rows={4} placeholder={t('contactForm.messagePlaceholder')} />
      </label>
      <Button type="submit" variant="whatsapp" className={styles.submit}><WhatsAppIcon aria-hidden="true" />{t('whatsappForm.submit')}</Button>
      <Typography className={`${styles.text} ${styles.wide}`}>
        {t('whatsappForm.noWhatsapp')}{' '}
        <Link href={`tel:${site.phone.tel}`} className={styles.link} dir="ltr">{site.phone.display}</Link>
      </Typography>
      <Typography className={`${styles.text} ${styles.wide}`}>
        {t('contactForm.privacy')}{' '}
        <Link href="/#privacy" target="_blank" className={styles.link}>{t('contactForm.privacyLink')}</Link>
      </Typography>
    </form>
  );
}
