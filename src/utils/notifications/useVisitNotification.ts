import { useEffect } from 'react';

export function useVisitNotification() {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production') return;
    if (sessionStorage.getItem('visit-notified')) return;

    const timer = window.setTimeout(() => {
      sessionStorage.setItem('visit-notified', 'true');

      fetch('/api/visit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          event: 'visit',
          source: getReferralSource(),
        }),
      })
        .then((response) => {
          if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
          }

          sessionStorage.setItem('visit-notified', 'true');
        })
        .catch(console.error);
    }, 2000);

    return () => window.clearTimeout(timer);
  }, []);
}
function getReferralSource(): string {
  if (!document.referrer) {
    return 'Direct / Unknown';
  }

  return new URL(document.referrer).hostname;
}
