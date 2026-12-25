import { useState, useEffect } from 'react';
import { SunIcon, MoonIcon } from './Icons.jsx';

function getInitialIsDark() {
  try {
    const saved = localStorage.getItem('theme');
    if (saved === 'light') return false;
    if (saved === 'dark') return true;
  } catch {}
  if (typeof document !== 'undefined') {
    return document.documentElement.classList.contains('dark') || true;
  }
  return true;
}

export default function LightDarkToggle({
  className = 'w-11 h-11 md:w-9 md:h-9 rounded-lg border border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface text-ink-secondary dark:text-ink-dark-secondary hover:bg-light-elevated dark:hover:bg-dark-elevated hover:text-ink-primary dark:hover:text-ink-dark-primary transition-colors duration-150 ease-craft flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:focus-visible:ring-accent-dark',
  minimal = false,
}) {
  const [isDark, setIsDark] = useState(getInitialIsDark);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
  }, [isDark]);

  useEffect(() => {
    const handleThemeEvent = (e) => {
      if (typeof e.detail?.isDark === 'boolean') {
        setIsDark(e.detail.isDark);
      }
    };

    const handleStorage = (e) => {
      if (e.key === 'theme' && (e.newValue === 'dark' || e.newValue === 'light')) {
        setIsDark(e.newValue === 'dark');
      }
    };

    window.addEventListener('portfolio:theme-change', handleThemeEvent);
    window.addEventListener('storage', handleStorage);

    return () => {
      window.removeEventListener('portfolio:theme-change', handleThemeEvent);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const handleToggle = () => {
    const nextIsDark = !isDark;
    setIsDark(nextIsDark);
    try {
      localStorage.setItem('theme', nextIsDark ? 'dark' : 'light');
    } catch {}
    window.dispatchEvent(
      new CustomEvent('portfolio:theme-change', { detail: { isDark: nextIsDark } })
    );
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className={className}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      aria-pressed={isDark}
      title={isDark ? 'Light mode' : 'Dark mode'}
    >
      {minimal ? (
        isDark ? (
          <SunIcon className="w-[18px] h-[18px]" />
        ) : (
          <MoonIcon className="w-[18px] h-[18px]" />
        )
      ) : isDark ? (
        <SunIcon className="w-4 h-4" />
      ) : (
        <MoonIcon className="w-4 h-4" />
      )}
    </button>
  );
}
