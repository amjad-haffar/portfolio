import container from './Container.module.css';
import styles from './SiteFooter.module.css';

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={`${container.container} ${styles.inner}`}>
        <span>Designed, developed and excessively overthought by me. 👽</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}