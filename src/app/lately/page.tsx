import type { Metadata } from 'next';
import { Container } from '../../components/layout/Container';
import { LatelySection } from '../../features/lately/LatelySection';
import { lately } from '../../features/lately/data';
import '../../features/lately/LatelyStyle.css';

export const metadata: Metadata = {
  title: 'Life Lately',
  description:
    'What Amjad Alhaffar is building, wondering about, listening to and figuring out lately.',
  alternates: { canonical: '/lately' },
};

export default function LifeLatelyPage() {
  const date = new Date(lately.updated + 'T12:00:00Z').toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });

  return (
    <div className={"lately-page"}>
      <Container>
        <header className={"lately-intro"}>
          <h1 className={"lately-title"}>Life, lately.</h1>
          <p className={"lately-updated"}>
            Last updated <time dateTime={lately.updated}>{date}</time>
          </p>
          <p className={"lately-description"}>{lately.introduction}</p>
        </header>
        <div>
          {lately.sections.map((section) => (
            <LatelySection key={section.id} section={section} />
          ))}
        </div>
      </Container>
    </div>
  );
}
