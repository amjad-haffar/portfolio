import { MusicPlayer } from '../../components/ui/MusicPlayer';
import type { Gift } from '../../data/gifts';
import styles from './GiftBoxStyle.module.css'

export function GiftContent({ gift }: { gift: Gift }) {
  return (
    <div className={styles["gift-content"]}>
      <p>{gift.text}</p>

      {gift.image && (
        <img src={gift.image.src} alt={gift.image.alt} loading="lazy" />
      )}

      {gift.link && (
        <a href={gift.link.url} target="_blank" rel="noopener noreferrer">
          {gift.link.label}
        </a>
      )}

      {gift.music && (
        <MusicPlayer
          key={gift.id}
          music={gift.music}
          title={gift.title}
          variant="gift"
        />
      )}
    </div>
  );
}