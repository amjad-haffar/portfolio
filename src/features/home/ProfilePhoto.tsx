'use client';

import styles from './ProfilePhoto.module.css';

import { useState, useEffect } from 'react';
import { profile } from '../../data/profile';

export function ProfilePhoto() {
  const [unavailable, setUnavailable] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setUnavailable(false);
      setIndex((prev) => (prev + 1) % profile.photos.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  return (
    <figure className={styles.card}>
      <div className={styles.portrait}>
        {unavailable ? (
          <span aria-hidden="true">{profile.initials}</span>
        ) : (
          profile.photos.map((photo, i) => (
            <img
              key={photo}
              src={photo}
              alt={`Portrait of ${profile.name}`}
              width="1024"
              height="1024"
              className={i === index ? styles.active : ''}
              aria-hidden={i !== index}
              onError={() => {
                if (i === index) setUnavailable(true);
              }}
            />
          ))
        )}
      </div>

      <figcaption className={styles.caption}>
        <strong>{profile.name}</strong>
        <p className={styles.eyebrow}>{profile.role}</p>
        {/* <span>{profile.location}</span> */}
      </figcaption>
    </figure>
  );
}
