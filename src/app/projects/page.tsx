import type { Metadata } from 'next';
import { Projects } from '../../features/projects/Projects';
export const metadata: Metadata = {
  title: 'Projects',
  description:
    'My open source and depoyed projects',
  alternates: { canonical: '/projects' },
};

export default function ProjectsPage() {

  return <Projects />;
}
