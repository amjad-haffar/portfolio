
'use client';

import styles from './ProjectGallery.module.css';
import { useState } from 'react';

export function ProjectGallery({
  name,
  screenshots,
  layout = 'mobile',
  videoDemo,
}: {
  name: string;
  screenshots: string[];
  layout?: 'mobile' | 'desktop';
  videoDemo?: string;
}) {
  const [activeSlide, setActiveSlide] = useState(0);

  function previousSlide() {
    setActiveSlide((current) =>
      (current - 1 + screenshots.length) % screenshots.length
    );
  }

  function nextSlide() {
    setActiveSlide((current) =>
      (current + 1) % screenshots.length
    );
  }

  if (videoDemo) {
    console.log("a7a");
    return (
      <div className={`${styles.gallery} ${layout === 'desktop' ? styles.desktop : ''}`}>
        <video
          className={styles.video}
          src={videoDemo}
          controls
          playsInline
          preload="metadata"
          aria-label={`${name} video demonstration`}
        />
      </div>
    );
  }

  if (screenshots.length === 0) return null;

  return (
    <div className={`${styles.gallery} ${layout === 'desktop' ? styles.desktop : ''}`}>
      <img
        className={styles.image}
        src={screenshots[activeSlide]}
        alt={`${name} screenshot ${activeSlide + 1}`}
      />
      {screenshots.length > 1 && (
        <div className={styles.controls}>
          <button type="button" onClick={previousSlide} aria-label="Previous screenshot">
            ←
          </button>
          <span aria-live="polite">
            {activeSlide + 1} / {screenshots.length}
          </span>
          <button type="button" onClick={nextSlide} aria-label="Next screenshot">
            →
          </button>
        </div>
      )}
    </div>
  );
}
