'use client';

import { useEffect } from 'react';
import { site } from '@/config/site';
import {
  COOKIE_PREFERENCES_CHANGED,
  COOKIE_PREFERENCES_KEY,
  readCookiePreferences,
} from '@/lib/cookiePreferences';

declare global {
  interface Window {
    [key: `ga-disable-${string}`]: boolean | undefined;
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let script: HTMLScriptElement | undefined;
let loaded = false;
let configured = false;

function syncAnalytics() {
  const disableKey = `ga-disable-${site.ga4Id}` as const;
  window[disableKey] = !readCookiePreferences().analytics;
  if (window[disableKey] || configured) return;

  const dataLayer = (window.dataLayer ??= []);
  if (!loaded) {
    if (script) return;
    const tag = document.createElement('script');
    script = tag;
    tag.async = true;
    tag.src = `https://www.googletagmanager.com/gtag/js?id=${site.ga4Id}`;
    tag.onload = () => {
      loaded = true;
      syncAnalytics();
    };
    tag.onerror = () => {
      tag.remove();
      script = undefined;
    };
    document.head.append(tag);
    return;
  }

  const gtag: NonNullable<Window['gtag']> = function () {
    if (!window[disableKey]) dataLayer.push(arguments);
  };
  window.gtag = gtag;
  configured = true;
  gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  gtag('js', new Date());
  gtag('config', site.ga4Id);
}

export default function AnalyticsConsent() {
  useEffect(() => {
    function syncStorage(event: StorageEvent) {
      if (event.key === COOKIE_PREFERENCES_KEY || event.key === null) syncAnalytics();
    }

    window.addEventListener(COOKIE_PREFERENCES_CHANGED, syncAnalytics);
    window.addEventListener('storage', syncStorage);
    window.addEventListener('pageshow', syncAnalytics);
    syncAnalytics();
    return () => {
      window.removeEventListener(COOKIE_PREFERENCES_CHANGED, syncAnalytics);
      window.removeEventListener('storage', syncStorage);
      window.removeEventListener('pageshow', syncAnalytics);
    };
  }, []);

  return null;
}
