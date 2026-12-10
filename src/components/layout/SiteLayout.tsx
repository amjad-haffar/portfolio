import styles from './SiteLayout.module.css';
import type { ReactNode } from 'react';
import { FloatingGift } from '../../features/gifts/FloatingGift';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { RouteScroll } from './RouteScroll';
import { VisitNotification } from '../../utils/notifications/VisitNotification';

import { ViewTransition } from 'react';

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <RouteScroll />
      <VisitNotification />
      <a className={styles.skipLink} href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <ViewTransition
          default="none"
          update={{
            forward: 'slide-forward',
            backward: 'slide-backward',
            default: 'none',
          }}
        >
          <div>{children}</div>
        </ViewTransition>
      </main>
      <SiteFooter />
      <FloatingGift />
    </>
  );
}
