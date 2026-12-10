import type { Metadata } from 'next';
import { Container } from '../components/layout/Container';
import { Hero } from '../features/home/Hero';
import HeroBackground from '../features/home/HeroBackground';
import { Skills } from '../features/home/Skills';
import { Education } from '../features/home/Education';
import { Projects } from '../features/projects/Projects';
import { Contact } from '../features/home/Contact';
import styles from '../features/home/Home.module.css';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function HomePage() {
  return (
    <>
      <div className={styles.intro}>
        <HeroBackground />
      </div>
      <div className={styles.intro}>
        <Container>
          <Hero />
        </Container>
      </div>
      {/* <Projects /> */}
      <div className={styles.education}>
        <Container className={styles.separator}>
          <Education />
        </Container>
      </div>
            <div className={styles.skills}>
        <Container>
          <Skills />
        </Container>
      </div>
      <div className={styles.contact}>
        <Container className={styles.separator}>
          <Contact />
        </Container>
      </div>
    </>
  );
}
