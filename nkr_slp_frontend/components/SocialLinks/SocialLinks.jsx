import { Box, IconButton } from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import GoogleIcon from '@mui/icons-material/Google';
import InstagramIcon from '@mui/icons-material/Instagram';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import site from '../../config/site.json';
import styles from './SocialLinks.module.css';

const socialLinks = [
  { label: 'Instagram', href: site.social.instagram, Icon: InstagramIcon, className: styles.instagram, external: true },
  { label: 'WhatsApp', href: `https://wa.me/${site.whatsapp}`, Icon: WhatsAppIcon, className: styles.whatsapp, external: true },
  { label: 'Facebook', href: site.social.facebook, Icon: FacebookIcon, className: styles.facebook, external: true },
  { label: 'Google', href: site.social.google, Icon: GoogleIcon, className: styles.google, external: true },
  { label: 'Email', href: `mailto:${site.email}`, Icon: EmailOutlinedIcon, className: styles.email },
];

export default function SocialLinks({ label }) {
  return (
    <Box component="nav" className={styles.bar} aria-label={label}>
      {socialLinks.map(({ label, href, Icon, className, external }) => (
        <IconButton
          key={label}
          component="a"
          href={href}
          aria-label={label}
          className={`${styles.link} ${className}`}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
        >
          <Icon aria-hidden="true" />
        </IconButton>
      ))}
    </Box>
  );
}
