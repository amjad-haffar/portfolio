import { Container } from '../../components/layout/Container';
import { otherProjects, projects } from '../../data/projects';
import { ProjectCard } from './ProjectCard';
import styles from './Projects.module.css';

export function Projects() {
  return (
    <section
      className={styles.projects}
      id="projects"
      tabIndex={-1}
      aria-labelledby="projects-title"
    >
      <Container>
        <h2 id="projects-title">Stories Behind the Projects :</h2>

        <section className={styles.category}>
          <h2>Professional Projects</h2>

          <div className={styles.cardGrid}>
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>

        <section className={styles.category}>
          <h2>Open Source Projects 👀</h2>

          <div className={styles.cardGrid}>
            {otherProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>
      </Container>
    </section>
  );
}