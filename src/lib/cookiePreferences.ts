export const COOKIE_PREFERENCES_KEY = 'cookiePrefs';
export const COOKIE_PREFERENCES_CHANGED = 'cookie-preferences-changed';

export type CookiePreferences = { analytics: boolean; marketing: boolean };

export function readCookiePreferences(): CookiePreferences {
  try {
    const value = JSON.parse(window.localStorage.getItem(COOKIE_PREFERENCES_KEY) ?? 'null');
    return { analytics: value?.analytics === true, marketing: value?.marketing === true };
  } catch {
    return { analytics: false, marketing: false };
  }
}

export function writeCookiePreferences(preferences: CookiePreferences) {
  window.localStorage.setItem(COOKIE_PREFERENCES_KEY, JSON.stringify(preferences));
  window.dispatchEvent(new Event(COOKIE_PREFERENCES_CHANGED));
}
