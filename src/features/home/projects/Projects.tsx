import { Container } from '../../../components/layout/Container';
import styles from './Projects.module.css';

import { otherProjects, projects } from './data';
import { ProjectStory } from './ProjectStory';

export function Projects() {
  return (
    <section
      className={styles.section}
      id="projects"
      tabIndex={-1}
      aria-labelledby="projects-title"
    >
      <Container>
        <h2 id="projects-title">Stories Behind the Projects :</h2>
        <div>
          {projects.map((project) => (
            <ProjectStory key={project.id} project={project} />
          ))}
        </div>
        <header className={styles.academicHeading}>
          <h2>Personal &amp; Academic Projects</h2>
          <h2>Source Code Available 👀</h2>
        </header>
        <div>
          {otherProjects.map((project) => (
            <ProjectStory key={project.id} project={project} />
          ))}
        </div>
      </Container>
    </section>
  );
}
