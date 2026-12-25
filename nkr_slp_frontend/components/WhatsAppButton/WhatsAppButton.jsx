'use client';

import { useEffect, useState } from 'react';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import site from '../../config/site.json';
import styles from './WhatsAppButton.module.css';

export default function WhatsAppButton({ label, footerRef }) {
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    if (!footerRef.current || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(([entry]) => setFooterVisible(entry.isIntersecting));
    observer.observe(footerRef.current);
    return () => observer.disconnect();
  }, [footerRef]);

  return (
    <a
      href={`https://wa.me/${site.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      className={`${styles.button} ${footerVisible ? styles.hidden : ''}`}
    >
      <WhatsAppIcon className={styles.icon} aria-hidden="true" />
      <span className={styles.label}>{label}</span>
    </a>
  );
}
