import styles from './Contact.module.css';
import { profile } from '../../content/profile';

export function Contact() {
  return (
    <section className={styles.contact} id="contact" tabIndex={-1} aria-labelledby="contact-title">
      <div>
        <h2 className={styles.title} id="contact-title">
          Get in touch
        </h2>
        <p className={styles.intro}>Want to have a chat? I’d love to hear from you.</p>
      </div>
      <div className={styles.links}>
        {profile.links.map(({ label, url }) => (
          <a target="_blank" rel="noopener noreferrer" key={label} href={url}>
            {label} <span aria-hidden="true">↗</span>
          </a>
        ))}
      </div>
    </section>
  );
}
