import { notFound } from 'next/navigation';
import Link from 'next/link';

import { projects, otherProjects } from '../../../data/projects';
import { ProjectStory } from '../../../features/projects/ProjectStory';
import { Container } from '../../../components/layout/Container';
import styles from '../../../features/projects/Projects.module.css';

const allProjects = [...projects, ...otherProjects];

export function generateStaticParams() {
  return allProjects.map((project) => ({
    slug: project.id,
  }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const project = allProjects.find(
    (project) => project.id === slug
  );

  if (!project) {
    notFound();
  }

  return (
    <section className={styles.projectPage}>
    <Container>
      <Link href="/projects" className={styles.backLink}
      
      transitionTypes={['backward']}
      >
        ← All projects
      </Link>

      <ProjectStory project={project} />
    </Container>
  </section>
  );
}