import styles from './ContactDialog.module.css';

const TOPICS = ['language', 'speech', 'voice', 'oral', 'feeding', 'colleaguesTraining', 'colleaguesLecture', 'colleaguesWorkshops', 'other'];
const REFERRALS = ['doctor', 'friend', 'instagram', 'facebook', 'google'];

export default function InquiryFields({ t, defaultTopic }) {
  return (
    <>
      <label className={`${styles.field} ${styles.wide}`}>
        <span>{t('contactForm.age')} <small>{t('contactForm.optional')}</small></span>
        <input name="age" maxLength={30} />
      </label>
      <label className={`${styles.field} ${styles.wide}`}>
        <span>{t('contactForm.topic')}</span>
        <select name="topic" defaultValue={defaultTopic}>
          {TOPICS.map((topic) => <option key={topic} value={topic}>{t(`contactForm.topics.${topic}`)}</option>)}
        </select>
      </label>
      <label className={`${styles.field} ${styles.wide}`}>
        <span>{t('contactForm.referral')} <small>{t('contactForm.optional')}</small></span>
        <select name="referral" defaultValue="">
          <option value="" />
          {REFERRALS.map((referral) => <option key={referral} value={referral}>{t(`contactForm.referrals.${referral}`)}</option>)}
        </select>
      </label>
    </>
  );
}
