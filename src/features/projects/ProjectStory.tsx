
import { ProjectGallery } from './ProjectGallery';
import type { Project } from '../../data/projects';
import { Tags } from '../../components/ui/Tags';
import styles from './Projects.module.css';

export function ProjectStory({ project }: { project: Project }) {
  return (
    <article
      id={project.id}
      tabIndex={-1}
      className={`${styles.story} ${project.screenshotLayout === 'desktop' ? styles.desktop : ''}`}
    >
      <header className={styles.header}>
        <h3>{project.name}</h3>
        <p className={styles.tagline}>{project.tagline}</p>
      </header>

      <div className={styles.content}>
        <ProjectGallery
          name={project.name}
          screenshots={project.screenshots}
          videoDemo={project.videoDemo}
          layout={project.screenshotLayout}
        />

        <div className={styles.details}>
          {project.sections.map((section) => (
            <section className={styles.section} key={section.title}>
              <h4>{section.title}</h4>
              {Array.isArray(section.text) ? (
                <ul className={styles.sectionList}>
                  {section.text.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p>{section.text}</p>
              )}
            </section>
          ))}
          {project.url && (
            <a href={project.url} target="_blank" rel="noopener noreferrer">
              View project ↗
            </a>
          )}
          {project.sourceCode && (
            <a href={project.sourceCode} target="_blank" rel="noopener noreferrer">
              Source Code ↗
            </a>
          )}
        </div>
      </div>

      <div className={styles.stack}>
        <Tags items={project.stack} />
      </div>
    </article>
  );
}
