import styles from './Hero.module.css';
import { profile } from '../../content/profile';
import { ProfilePhoto } from './ProfilePhoto';

import HeroBackground from './HeroBackground';
export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="intro-title">
      <div>
        <HeroBackground />
        <p className={styles.eyebrow}>{profile.role}</p>
        <h1 className={styles.title} id="intro-title">
          {profile.headline}
        </h1>
        <p className={styles.intro}>{profile.intro}</p>
        <div className={styles.actions}>
          <a className={`${styles.button} ${styles.primary}`} href="#projects">
            View projects <span aria-hidden="true">↓</span>
          </a>
          <a className={`${styles.button} ${styles.secondary}`} href="#contact">
            About Me
          </a>
        </div>
      </div>
      <ProfilePhoto />
    </section>
  );
}
