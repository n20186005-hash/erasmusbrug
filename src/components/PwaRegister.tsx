'use client';

import { useEffect } from 'react';

export default function PwaRegister() {
  useEffect(() => {
    // Remove entries saved by the retired live weather widget.
    try {
      const storage = window.localStorage;
      for (let index = storage.length - 1; index >= 0; index -= 1) {
        const key = storage.key(index);
        if (key?.startsWith('erasmusbrug.weather.v1.')) storage.removeItem(key);
      }
    } catch {
      // Storage can be unavailable in private browsing contexts.
    }

    if (process.env.NODE_ENV !== 'production' || !('serviceWorker' in navigator)) return;

    function register() {
      navigator.serviceWorker.register('/sw.js').catch(() => {
        // Registration failure does not block the page.
      });
    }

    if (document.readyState === 'complete') register();
    else window.addEventListener('load', register, { once: true });
    return () => window.removeEventListener('load', register);
  }, []);

  return null;
}
