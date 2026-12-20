import { useState, useEffect } from 'react';
import { SunIcon, MoonIcon } from './Icons.jsx';

export default function LightDarkToggle({
  className = 'w-11 h-11 md:w-9 md:h-9 rounded-lg border border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface text-ink-secondary dark:text-ink-dark-secondary hover:bg-light-elevated dark:hover:bg-dark-elevated hover:text-ink-primary dark:hover:text-ink-dark-primary transition-colors duration-150 ease-craft flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:focus-visible:ring-accent-dark',
  minimal = false,
}) {
  const [isDark, setIsDark] = useState(() => {
    try {
      return localStorage.getItem('theme') === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      try {
        localStorage.setItem('theme', 'dark');
      } catch {}
    } else {
      document.documentElement.classList.remove('dark');
      try {
        localStorage.setItem('theme', 'light');
      } catch {}
    }
  }, [isDark]);

  return (
    <button
      type="button"
      onClick={() => setIsDark((prev) => !prev)}
      className={className}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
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
