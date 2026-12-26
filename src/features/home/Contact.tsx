import styles from './Contact.module.css';
import { profile } from '../../data/profile';
import { FaLinkedin, FaInstagram, FaGithub } from 'react-icons/fa6';

const socials = [
  { label: 'LinkedIn', Icon: FaLinkedin },
  { label: 'Instagram', Icon: FaInstagram },
  { label: 'GitHub', Icon: FaGithub },
];

export function Contact() {
  return (
    <nav className={styles.socials} id="contact" aria-label="Social links">
      {socials.map(({ label, Icon }) => {
        const link = profile.links.find(
          (link) => link.label.toLowerCase() === label.toLowerCase()
        );

        if (!link) return null;

        return (
          <a
            key={label}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
          >
            <Icon aria-hidden="true" />
          </a>
        );
      })}
    </nav>
  );
}