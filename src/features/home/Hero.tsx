import styles from './Hero.module.css';
import { profile } from '../../data/profile';
import { ProfilePhoto } from './ProfilePhoto';
import Link from 'next/link';
import HeroBackground from './HeroBackground';
import { Contact } from './Contact';
export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="intro-title">
      <div>
        <HeroBackground />
        <h1 className={styles.title} id="intro-title">
          {profile.headline}
        </h1>
        <p className={styles.intro}>{profile.intro}</p>
        <div className={styles.actions}>
          <Link className={`${styles.button} ${styles.primary}`} href="/projects"
            transitionTypes={['forward']}
          >
            <p> View Projects </p>
          </Link>
        </div>
      </div>
      <div className={styles.profile}>
        <ProfilePhoto />
        <Contact />
      </div>
    </section>
  );
}
