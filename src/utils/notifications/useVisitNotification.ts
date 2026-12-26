import { useEffect } from 'react';

export function useVisitNotification() {
  useEffect(() => {
    console.log('Visit notification effect triggered');
    if (process.env.NODE_ENV !== 'production') return;
    console.log('Environment:', process.env.NODE_ENV);
    console.log('Session:', sessionStorage.getItem('visit-notified'));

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

          console.log('Notification successful');
        })
        .catch((e) => {
          console.error('Notification failed:', e);
        });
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
