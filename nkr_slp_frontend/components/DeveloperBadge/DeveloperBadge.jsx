import styles from './DeveloperBadge.module.css';

export default function DeveloperBadge() {
  return <aside className={styles.badge} aria-label="Website credit" lang="en">Powered by <strong>Nir Reich</strong></aside>;
}
