'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

export function VisitTracker() {
  const pathname = usePathname();

  useEffect(() => {
    let sessionId = '';
    try {
      sessionId = sessionStorage.getItem('calyvra_sid') || '';
      if (!sessionId) {
        sessionId = Math.random().toString(36).slice(2) + Date.now().toString(36);
        sessionStorage.setItem('calyvra_sid', sessionId);
      }
    } catch {
      sessionId = 'anon';
    }

    fetch('/api/visits', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId, path: pathname || '/' }),
    }).catch(() => {});
  }, [pathname]);

  return null;
}
