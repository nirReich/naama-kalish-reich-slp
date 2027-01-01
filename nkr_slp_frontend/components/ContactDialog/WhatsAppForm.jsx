import { Link, Typography } from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { whatsappUrl } from '../../app/whatsapp';
import site from '../../config/site.json';
import Button from '../Button/Button';
import InquiryFields from './InquiryFields';
import styles from './ContactDialog.module.css';

export default function WhatsAppForm({ t, defaultTopic }) {
  const submit = (event) => {
    event.preventDefault();
    const { name, age, topic, referral, message } = Object.fromEntries(new FormData(event.currentTarget));
    const text = [
      t('whatsappForm.greeting'),
      `${t('whatsappForm.name')}: ${name.trim()}`,
      ...(age.trim() ? [`${t('contactForm.age')}: ${age.trim()}`] : []),
      `${t('whatsappForm.topic')}: ${t(`contactForm.topics.${topic}`)}`,
      ...(referral ? [`${t('contactForm.referral')}: ${t(`contactForm.referrals.${referral}`)}`] : []),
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
      <InquiryFields t={t} defaultTopic={defaultTopic} />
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
