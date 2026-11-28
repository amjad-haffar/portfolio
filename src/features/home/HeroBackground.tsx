'use client';

import styles from './HeroBackground.module.css';

import { useEffect, useState } from 'react';

const symbols = ['♪', '♫', '♩', '01', '</>', '{ }'];

function createParticles() {
  return Array.from({ length: 40 }, (_, i) => ({
    symbol: symbols[i % symbols.length],
    left: `${Math.random() * 100}%`,
    top: '100%',
    size: `${18 + Math.random() * 32}px`,
    duration: `${10 + Math.random() * 15}s`,
    delay: `${-Math.random() * 25}s`,
  }));
}

let browserParticles: ReturnType<typeof createParticles> | undefined;

export default function HeroBackground() {
  const [particles, setParticles] = useState<ReturnType<typeof createParticles>>([]);

  useEffect(() => {
    browserParticles ??= createParticles();
    setParticles(browserParticles);
  }, []);

  return (
    <div className={styles.background} aria-hidden="true">
      {particles.map((particle, i) => (
        <span
          key={i}
          style={{
            left: particle.left,
            top: particle.top,
            fontSize: particle.size,
            animationDuration: particle.duration,
            animationDelay: particle.delay,
          }}
        >
          {particle.symbol}
        </span>
      ))}
    </div>
  );
}
