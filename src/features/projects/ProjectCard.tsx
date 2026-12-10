import Link from 'next/link';
import type { Project } from '../../data/projects';
import styles from './Projects.module.css';

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.id}`}
      className={styles.card}
      transitionTypes={['forward']}
    >
      <div className={styles.cardPreview}>
        {project.screenshots[0] && (
          <img
            src={project.screenshots[0]}
            alt={`${project.name} preview`}
          />
        )}
      </div>

      <div className={styles.cardInfo}>
        <div className={styles.cardTitle}>
          <h3>{project.name}</h3>
        </div>

        <p className={styles.cardCategory}>
          {project.category?.join(' & ')}
        </p>
      </div>
    </Link>
  );
}