import { useState, useEffect } from 'react';
import {
  isConsentRequiredRegion,
  getStoredConsent,
  saveConsent,
  enableGA4,
  disableGA4,
} from '../utils/analytics.js';
import { CloseIcon } from './Icons.jsx';

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = getStoredConsent();
    if (window.location.hash === '#cookie-preferences') {
      setVisible(true);
    } else if (stored === 'accepted') {
      enableGA4();
    } else if (stored === 'declined') {
      disableGA4();
    } else if (isConsentRequiredRegion()) {
      setVisible(true);
    } else {
      enableGA4();
    }

    const handleOpenPreferences = () => {
      setVisible(true);
    };
    const handleHashChange = () => {
      if (window.location.hash === '#cookie-preferences') {
        setVisible(true);
      }
    };
    window.addEventListener('portfolio:open-cookie-preferences', handleOpenPreferences);
    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('portfolio:open-cookie-preferences', handleOpenPreferences);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  const handleAccept = () => {
    saveConsent('accepted');
    setVisible(false);
  };

  const handleDecline = () => {
    saveConsent('declined');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      role="dialog"
      aria-label="Cookie and analytics preferences"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-5 sm:bottom-5 sm:w-[380px] z-40 rounded-2xl bg-white dark:bg-[#080A06] border border-zinc-200 dark:border-zinc-800 shadow-2xl p-4 sm:p-5 text-zinc-900 dark:text-[#ECEEEB]"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-accent dark:bg-accent-dark shrink-0" aria-hidden="true" />
          <p className="text-xs font-mono uppercase tracking-[0.06em] text-zinc-500 dark:text-zinc-400">
            Analytics &amp; Cookies
          </p>
        </div>

        <button
          type="button"
          onClick={handleDecline}
          aria-label="Decline analytics and close banner"
          className="w-8 h-8 -mt-1 -mr-1 rounded-lg inline-flex items-center justify-center text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-900 dark:hover:text-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:focus-visible:ring-accent-dark"
        >
          <CloseIcon className="w-4 h-4" />
        </button>
      </div>

      <p className="mt-2.5 text-xs sm:text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-400">
        This portfolio uses Google Analytics 4 only if you accept, to measure visits and contact form interactions.{' '}
        <a
          href={`${import.meta.env.BASE_URL}privacy.html`}
          className="underline underline-offset-2 text-zinc-900 dark:text-white hover:text-accent dark:hover:text-accent-dark transition-colors"
        >
          Privacy Policy
        </a>
      </p>

      <div className="mt-4 flex items-center gap-2.5">
        <button
          type="button"
          onClick={handleAccept}
          className="flex-1 h-9 px-4 rounded-lg bg-accent hover:bg-accent-hover dark:bg-accent-dark dark:hover:bg-accent-dark-hover text-white dark:text-[#0D100F] text-xs font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:focus-visible:ring-accent-dark"
        >
          Accept
        </button>
        <button
          type="button"
          onClick={handleDecline}
          className="flex-1 h-9 px-4 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#111410] hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-700 dark:text-zinc-200 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:focus-visible:ring-accent-dark"
        >
          Decline
        </button>
      </div>
    </aside>
  );
}
