import container from './Container.module.css';
import styles from './SiteFooter.module.css';

export function SiteFooter() {
  return (
    <footer className={`${container.container} ${styles.footer}`}>
      <span>Designed, developed and excessively overthought by me. 👽</span>
      <a href="#top">Back to top ↑</a>
    </footer>
  );
}
