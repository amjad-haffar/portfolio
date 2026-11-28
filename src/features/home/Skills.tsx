import styles from './Skills.module.css';
import { profile } from '../../content/profile';
import { Tags } from '../../components/ui/Tags';

export function Skills() {
  return (
    <section className={styles.section} id="skills" tabIndex={-1} aria-labelledby="skills-title">
      <span id="about" tabIndex={-1} className={styles.legacyAnchor} />
      <h2 className={styles.title} id="skills-title">
        Main Skills
      </h2>
      <div>
        <Tags items={profile.skills} variant="skills" />
      </div>
    </section>
  );
}
