import { Button as MuiButton } from '@mui/material';
import styles from './Button.module.css';

export default function Button({ variant = 'primary', className = '', ...props }) {
  return <MuiButton className={`${styles[variant]} ${className}`} {...props} />;
}
