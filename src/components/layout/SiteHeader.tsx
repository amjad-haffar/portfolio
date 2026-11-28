'use client';

import { Container } from './Container';

import styles from './SiteHeader.module.css';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { profile } from '../../content/profile';

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className={styles.header} id="top" tabIndex={-1}>
      <Container className={styles.inner}>
        <Link className={styles.brand} href="/">
          {profile.name}
        </Link>
        <nav className={styles.navigation} aria-label="Main navigation">
          <Link href="/" aria-current={pathname === '/' ? 'page' : undefined}>
            Home
          </Link>
          <Link href="/lately" aria-current={pathname === '/lately' ? 'page' : undefined}>
            Life Lately
          </Link>
        </nav>
      </Container>
    </header>
  );
}
