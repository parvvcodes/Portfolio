import { useState, useEffect, useRef, useCallback } from 'react';
import LightDarkToggle from './LightDarkToggle.jsx';
import SearchModal from './SearchModal.jsx';
import {
  HomeIcon,
  UserIcon,
  LayersIcon,
  CodeIcon,
  BriefcaseIcon,
  MailIcon,
  SearchIcon,
  MenuIcon,
  CloseIcon,
  GitHubIcon,
  LinkedInIcon,
  XIcon,
} from './Icons.jsx';

function BrandLogo({ className = 'w-8 h-8' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 36 36"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="34"
        height="34"
        rx="8"
        strokeWidth="1.5"
        className="fill-accent stroke-accent dark:fill-ink-dark-primary dark:stroke-ink-dark-primary transition-colors duration-150"
      />
      <text
        x="50%"
        y="53%"
        dominantBaseline="middle"
        textAnchor="middle"
        fontFamily="'Instrument Sans', system-ui, sans-serif"
        fontWeight="600"
        fontSize="14"
        letterSpacing="0.02em"
        className="fill-light-surface dark:fill-dark-bg transition-colors duration-150"
      >
        PS
      </text>
    </svg>
  );
}

const navItems = [
  { id: 'hero', label: 'Home', icon: <HomeIcon className="w-4 h-4" /> },
  { id: 'about', label: 'About', icon: <UserIcon className="w-4 h-4" /> },
  { id: 'tech', label: 'Skills', icon: <LayersIcon className="w-4 h-4" /> },
  { id: 'projects', label: 'Projects', icon: <CodeIcon className="w-4 h-4" /> },
  { id: 'experience', label: 'Experience', icon: <BriefcaseIcon className="w-4 h-4" /> },
  { id: 'contact', label: 'Contact', icon: <MailIcon className="w-4 h-4" /> },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const scrollYRef = useRef(0);
  const isLockedRef = useRef(false);

  const lockScroll = useCallback(() => {
    if (document.body.style.position === 'fixed') return;
    scrollYRef.current = window.scrollY || window.pageYOffset || 0;
    isLockedRef.current = true;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollYRef.current}px`;
    document.body.style.left = '0';
    document.body.style.right = '0';
    document.body.style.width = '100%';
    document.body.style.overflow = 'hidden';
  }, []);

  const unlockScroll = useCallback((restorePosition = true) => {
    if (!isLockedRef.current) return;
    isLockedRef.current = false;
    const wasFixed = document.body.style.position === 'fixed';
    const savedY = scrollYRef.current;

    document.documentElement.style.overflow = '';
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.left = '';
    document.body.style.right = '';
    document.body.style.width = '';
    document.body.style.overflow = '';

    if (restorePosition && wasFixed) {
      const prevBehavior = document.documentElement.style.scrollBehavior;
      document.documentElement.style.scrollBehavior = 'auto';
      window.scrollTo(0, savedY);
      document.documentElement.style.scrollBehavior = prevBehavior;
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled((window.scrollY || window.pageYOffset || 0) > 8);

      const sections = ['hero', 'about', 'tech', 'projects', 'experience', 'contact'];
      const current = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 140 && rect.bottom >= 140;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleSearchShortcut = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setMobileMenuOpen(false);
        setSearchOpen((prev) => !prev);
        return;
      }

      if (e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const target = e.target;
        const tagName = target?.tagName;
        if (
          tagName === 'INPUT' ||
          tagName === 'TEXTAREA' ||
          tagName === 'SELECT' ||
          target?.isContentEditable
        ) {
          return;
        }
        e.preventDefault();
        setMobileMenuOpen(false);
        setSearchOpen(true);
      }
    };

    window.addEventListener('keydown', handleSearchShortcut);
    return () => window.removeEventListener('keydown', handleSearchShortcut);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      lockScroll();
    } else if (!searchOpen) {
      unlockScroll(true);
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 768) setMobileMenuOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      if (!searchOpen) {
        unlockScroll(true);
      }
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileMenuOpen, searchOpen, lockScroll, unlockScroll]);

  const handleNavClick = (sectionId) => {
    unlockScroll(true);
    setMobileMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      requestAnimationFrame(() => {
        element.scrollIntoView({ behavior: 'smooth' });
      });
    }
  };

  const openSearch = () => {
    unlockScroll(true);
    setMobileMenuOpen(false);
    setSearchOpen(true);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 h-16 z-40 border-b transition-colors duration-150 ease-craft ${
          isScrolled
            ? 'bg-light-bg/92 dark:bg-dark-bg/92 backdrop-blur-md border-light-border dark:border-dark-border'
            : 'bg-light-bg/80 dark:bg-dark-bg/80 backdrop-blur-sm border-transparent'
        } ${mobileMenuOpen ? 'touch-none' : ''}`}
      >
        <div className="w-full max-w-6xl h-full mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
          {/* Left: Brand Identity */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('hero');
            }}
            className="min-h-[44px] inline-flex items-center gap-2.5 shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:focus-visible:ring-accent-dark"
            aria-label="Parv Shah — Home"
          >
            <BrandLogo className="w-8 h-8" />
            <span className="text-[15px] font-medium tracking-[-0.01em] text-ink-primary dark:text-ink-dark-primary">
              Parv Shah
            </span>
          </a>

          {/* Center: Desktop Navigation */}
          <nav className="hidden md:flex items-center md:gap-0.5 lg:gap-1" aria-label="Main navigation">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative h-8 md:px-2.5 lg:px-3 rounded-lg text-[14px] font-medium transition-colors duration-150 ease-craft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:focus-visible:ring-accent-dark ${
                    isActive
                      ? 'text-ink-primary dark:text-ink-dark-primary bg-light-elevated dark:bg-dark-elevated'
                      : 'text-ink-secondary dark:text-ink-dark-secondary hover:text-ink-primary dark:hover:text-ink-dark-primary hover:bg-light-elevated/60 dark:hover:bg-dark-elevated/60'
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5">
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-accent dark:bg-accent-dark" aria-hidden="true" />
                    )}
                    {item.label}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Right: Search, Theme Toggle, Mobile Menu */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search sections and projects"
              title="Search (Ctrl+K or /)"
              className="w-11 h-11 md:w-auto md:h-9 md:px-3 rounded-lg border border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface text-ink-secondary dark:text-ink-dark-secondary hover:bg-light-elevated dark:hover:bg-dark-elevated hover:text-ink-primary dark:hover:text-ink-dark-primary transition-colors duration-150 ease-craft inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:focus-visible:ring-accent-dark"
            >
              <SearchIcon className="w-4 h-4 shrink-0" />
              <span className="hidden lg:inline text-[13px]">Search</span>
              <kbd className="hidden md:inline-flex items-center px-1.5 py-0.5 rounded bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border font-mono text-[11px] leading-none text-ink-muted dark:text-ink-dark-muted">
                /
              </kbd>
            </button>

            <LightDarkToggle
              minimal
              className="w-11 h-11 md:w-9 md:h-9 rounded-lg border border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface text-ink-secondary dark:text-ink-dark-secondary hover:bg-light-elevated dark:hover:bg-dark-elevated hover:text-ink-primary dark:hover:text-ink-dark-primary transition-colors duration-150 ease-craft flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:focus-visible:ring-accent-dark"
            />

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden w-11 h-11 rounded-lg border border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface text-ink-primary dark:text-ink-dark-primary hover:bg-light-elevated dark:hover:bg-dark-elevated transition-colors duration-150 ease-craft flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:focus-visible:ring-accent-dark"
              aria-label="Open menu"
              aria-expanded={mobileMenuOpen}
            >
              <MenuIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Backdrop */}
      <div
        onClick={() => setMobileMenuOpen(false)}
        aria-hidden="true"
        className={`md:hidden fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] touch-none overscroll-none transition-opacity duration-200 ease-craft ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Mobile Slide-Over Drawer */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-hidden={!mobileMenuOpen}
        aria-label="Mobile navigation menu"
        className={`md:hidden fixed top-0 right-0 h-dvh max-h-dvh w-[84%] max-w-[320px] z-50 bg-light-surface dark:bg-dark-surface border-l border-light-border dark:border-dark-border p-6 flex flex-col justify-between overflow-y-auto overscroll-contain touch-pan-y transition-[transform,visibility] duration-200 ease-craft ${
          mobileMenuOpen ? 'translate-x-0 visible' : 'translate-x-full invisible pointer-events-none'
        }`}
      >
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-light-border dark:border-dark-border">
            <div className="flex items-center gap-2.5">
              <BrandLogo className="w-7 h-7" />
              <span className="text-[15px] font-medium text-ink-primary dark:text-ink-dark-primary">
                Parv Shah
              </span>
            </div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close menu"
              className="w-11 h-11 flex items-center justify-center rounded-lg text-ink-secondary dark:text-ink-dark-secondary hover:bg-light-elevated dark:hover:bg-dark-elevated hover:text-ink-primary dark:hover:text-ink-dark-primary transition-colors duration-150"
            >
              <CloseIcon className="w-4 h-4" />
            </button>
          </div>

          <nav className="mt-4 flex flex-col gap-1" aria-label="Mobile sections">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full h-11 px-3 rounded-lg flex items-center gap-3 text-[15px] font-medium transition-colors duration-150 ${
                    isActive
                      ? 'bg-light-elevated dark:bg-dark-elevated text-ink-primary dark:text-ink-dark-primary'
                      : 'text-ink-secondary dark:text-ink-dark-secondary hover:bg-light-elevated/60 dark:hover:bg-dark-elevated/60 hover:text-ink-primary dark:hover:text-ink-dark-primary'
                  }`}
                >
                  <span className="w-5 flex items-center justify-center text-ink-muted dark:text-ink-dark-muted">
                    {item.icon}
                  </span>
                  <span className="flex-1 text-left">{item.label}</span>
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-accent dark:bg-accent-dark" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="pt-6 border-t border-light-border dark:border-dark-border space-y-4">
          <div className="space-y-0.5">
            <p className="text-xs text-ink-muted dark:text-ink-dark-muted">Direct contact</p>
            <a
              href="mailto:shahparv100@gmail.com"
              onClick={() => setMobileMenuOpen(false)}
              className="min-h-[44px] flex items-center text-sm font-medium text-ink-primary dark:text-ink-dark-primary hover:text-[#EA4335] transition-colors duration-200 break-all"
            >
              shahparv100@gmail.com
            </a>
            <a
              href="tel:+919426245623"
              onClick={() => setMobileMenuOpen(false)}
              className="min-h-[44px] flex items-center text-sm font-mono tabular-nums text-ink-secondary dark:text-ink-dark-secondary hover:text-ink-primary dark:hover:text-ink-dark-primary transition-colors"
            >
              +91 94262 45623
            </a>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href="https://github.com/parvvcodes"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="group w-11 h-11 rounded-lg border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-ink-secondary dark:text-ink-dark-secondary hover:bg-light-elevated dark:hover:bg-dark-elevated transition-colors duration-200 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:focus-visible:ring-accent-dark"
            >
              <GitHubIcon className="w-4 h-4 transition-colors duration-200 ease-craft group-hover:text-[#181717] dark:group-hover:text-[#FFFFFF] group-focus-visible:text-[#181717] dark:group-focus-visible:text-[#FFFFFF]" />
            </a>
            <a
              href="https://www.linkedin.com/in/parv-shah-778872305/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="group w-11 h-11 rounded-lg border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-ink-secondary dark:text-ink-dark-secondary hover:bg-light-elevated dark:hover:bg-dark-elevated transition-colors duration-200 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:focus-visible:ring-accent-dark"
            >
              <LinkedInIcon className="w-4 h-4 transition-colors duration-200 ease-craft group-hover:text-[#0A66C2] group-focus-visible:text-[#0A66C2]" />
            </a>
            <a
              href="https://x.com/parv_shah25853?s=11"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X Profile"
              className="group w-11 h-11 rounded-lg border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-ink-secondary dark:text-ink-dark-secondary hover:bg-light-elevated dark:hover:bg-dark-elevated transition-colors duration-200 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:focus-visible:ring-accent-dark"
            >
              <XIcon className="w-4 h-4 transition-colors duration-200 ease-craft group-hover:text-[#000000] dark:group-hover:text-[#FFFFFF] group-focus-visible:text-[#000000] dark:group-focus-visible:text-[#FFFFFF]" />
            </a>
            <a
              href="mailto:shahparv100@gmail.com"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Email Parv Shah"
              className="group w-11 h-11 rounded-lg border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-ink-secondary dark:text-ink-dark-secondary hover:bg-light-elevated dark:hover:bg-dark-elevated transition-colors duration-200 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:focus-visible:ring-accent-dark"
            >
              <MailIcon className="w-4 h-4 transition-colors duration-200 ease-craft group-hover:text-[#EA4335] group-focus-visible:text-[#EA4335]" />
            </a>
          </div>
        </div>
      </aside>

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        navItems={navItems}
      />
    </>
  );
}
