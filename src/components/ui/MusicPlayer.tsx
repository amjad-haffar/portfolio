import type { MusicRecommendation } from './MusicPlayer.types';
import styles from './MusicPlayer.module.css';

export function MusicPlayer({
  music,
  title = 'On repeat music player',
  variant = 'default',
}: {
  music: MusicRecommendation;
  title?: string;
  variant?: 'default' | 'gift';
}) {
  return (
    <iframe
      className={[styles.player, styles[music.provider], variant === 'gift' ? styles.gift : '']
        .filter(Boolean)
        .join(' ')}
      src={
        music.provider === 'spotify'
          ? `https://open.spotify.com/embed/track/${music.id}`
          : `https://www.youtube-nocookie.com/embed/${music.id}`
      }
      title={title}
      loading="lazy"
      allow="encrypted-media; fullscreen; picture-in-picture"
      allowFullScreen
    />
  );
}
