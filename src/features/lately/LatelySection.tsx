import { MusicPlayer } from '../../components/ui/MusicPlayer';
import type { LatelySection as LatelySectionData } from '../../data/Lately';

export function LatelySection({ section }: { section: LatelySectionData }) {
  return (
    <section className={"lately-note"} aria-labelledby={section.id}>
      <h2
        id={section.id}
        className={`lately-heading lately-${section.id}`}
      >
        {section.title}
      </h2>
      <div className={"lately-content"}>
        <p className={"lately-text"}>{section.text}</p>
        {section.music && <MusicPlayer music={section.music} />}
        {section.image && (
          <figure className={"lately-figure"}>
            <img src={section.image.src} alt={section.image.alt} loading="lazy" />
            {section.image.caption && (
              <figcaption className={"lately-caption"}>{section.image.caption}</figcaption>
            )}
          </figure>
        )}
        {section.links && (
          <ul className={"lately-links"}>
            {section.links.map((link) => (
              <li key={link.url}>
                <a href={link.url}>{link.label}</a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
