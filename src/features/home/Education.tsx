import styles from './Education.module.css';
import { credentials } from '../../content/education';

export function Education() {
  return (
    <section
      className={styles.section}
      id="education"
      tabIndex={-1}
      aria-labelledby="education-title"
    >
      <h2 className={styles.title} id="education-title">
        Education
      </h2>
      <div>
        {credentials.map((item) => (
          <article className={styles.entry} key={item.title}>
            <div className={styles.entryHeading}>
              <h3 className={styles.heading}>{item.title}</h3>
              <span className={styles.date}>{item.date}</span>
            </div>
            <p className={styles.organization}>{item.issuer}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
