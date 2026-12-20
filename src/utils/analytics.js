export const CONSENT_STORAGE_KEY = 'cookie_consent';

const CONSENT_TIMEZONES = new Set([
  // UK & Crown Dependencies
  'Europe/London',
  'Europe/Belfast',
  'Europe/Guernsey',
  'Europe/Isle_of_Man',
  'Europe/Jersey',
  'Europe/Gibraltar',
  // Switzerland & Liechtenstein
  'Europe/Zurich',
  'Europe/Busingen',
  'Europe/Vaduz',
  // EU / EEA
  'Europe/Amsterdam',
  'Europe/Andorra',
  'Europe/Athens',
  'Europe/Berlin',
  'Europe/Bratislava',
  'Europe/Brussels',
  'Europe/Bucharest',
  'Europe/Budapest',
  'Europe/Copenhagen',
  'Europe/Dublin',
  'Europe/Helsinki',
  'Europe/Lisbon',
  'Europe/Ljubljana',
  'Europe/Luxembourg',
  'Europe/Madrid',
  'Europe/Malta',
  'Europe/Mariehamn',
  'Europe/Monaco',
  'Europe/Nicosia',
  'Europe/Oslo',
  'Europe/Paris',
  'Europe/Prague',
  'Europe/Riga',
  'Europe/Rome',
  'Europe/San_Marino',
  'Europe/Sofia',
  'Europe/Stockholm',
  'Europe/Tallinn',
  'Europe/Vatican',
  'Europe/Vienna',
  'Europe/Vilnius',
  'Europe/Warsaw',
  'Europe/Zagreb',
  'Atlantic/Azores',
  'Atlantic/Canary',
  'Atlantic/Faroe',
  'Atlantic/Madeira',
  'Atlantic/Reykjavik',
  'Asia/Nicosia',
]);

const CONSENT_COUNTRY_CODES = new Set([
  'AT', 'BE', 'BG', 'CH', 'CY', 'CZ', 'DE', 'DK', 'EE', 'ES',
  'FI', 'FR', 'GB', 'GR', 'HR', 'HU', 'IE', 'IS', 'IT', 'LI',
  'LT', 'LU', 'LV', 'MT', 'NL', 'NO', 'PL', 'PT', 'RO', 'SE',
  'SI', 'SK', 'UK',
]);

export function isConsentRequiredRegion() {
  if (typeof Intl !== 'undefined') {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (tz && CONSENT_TIMEZONES.has(tz)) {
        return true;
      }
      if (tz) {
        return false;
      }
    } catch {}
  }

  if (typeof navigator !== 'undefined' && navigator.language) {
    const parts = navigator.language.split('-');
    const region = parts[1]?.toUpperCase();
    if (region && CONSENT_COUNTRY_CODES.has(region)) {
      return true;
    }
  }

  // Default to requiring explicit consent if region cannot be determined
  return true;
}

export function getStoredConsent() {
  try {
    const value = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (value === 'accepted' || value === 'declined') {
      return value;
    }
  } catch {}
  return null;
}

export function saveConsent(choice) {
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {}

  if (choice === 'accepted') {
    enableGA4();
  } else {
    disableGA4();
  }
}

export function enableGA4() {
  if (typeof window !== 'undefined' && typeof window.loadGA4 === 'function') {
    window.loadGA4();
  }
}

export function disableGA4() {
  if (typeof window === 'undefined') return;
  const id = window.GA_MEASUREMENT_ID;
  if (id) {
    window[`ga-disable-${id}`] = true;
  }
}

export function trackEvent(eventName, params = {}) {
  if (typeof window === 'undefined') return;
  if (!window.__ga4Loaded || typeof window.gtag !== 'function') return;
  window.gtag('event', eventName, params);
}
