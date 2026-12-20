import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { projects } from './Projects.jsx';
import {
  SearchIcon,
  CloseIcon,
  CodeIcon,
  FileTextIcon,
  MoonIcon,
  HomeIcon,
  LayersIcon,
  BriefcaseIcon,
  BookIcon,
  MailIcon,
  ArrowUpRightIcon,
  CheckIcon,
  GitHubIcon,
  LinkedInIcon,
} from './Icons.jsx';

const EMAIL = 'shahparv100@gmail.com';
const GITHUB_URL = 'https://github.com/parvvcodes';
const LINKEDIN_URL = 'https://www.linkedin.com/in/parv-shah-778872305/';
const X_URL = 'https://x.com/parv_shah25853?s=11';

function CopyIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

function MessageSquareIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}

function XSocialIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function matchesQuery(text, query) {
  const q = query.trim().toLowerCase();
  if (!q) return true;

  const haystack = text.toLowerCase();
  const tokens = q.split(/\s+/).filter(Boolean);
  if (tokens.every((token) => haystack.includes(token))) {
    return true;
  }

  // Fuzzy ordered character subsequence fallback across compact query
  const compactQuery = q.replace(/\s+/g, '');
  let qi = 0;
  for (let i = 0; i < haystack.length && qi < compactQuery.length; i += 1) {
    if (haystack[i] === compactQuery[qi]) {
      qi += 1;
    }
  }
  return qi === compactQuery.length;
}

const projectIconThemes = [
  'bg-sky-500/10 border-sky-500/25 text-sky-700 dark:text-sky-400',
  'bg-teal-500/10 border-teal-500/25 text-teal-700 dark:text-teal-400',
  'bg-violet-500/10 border-violet-500/25 text-violet-700 dark:text-violet-400',
  'bg-amber-500/10 border-amber-500/25 text-amber-700 dark:text-amber-400',
];

const GROUPS = [
  'Quick Actions',
  'Projects & Works',
  'Jump to Section',
  'Socials & Profiles',
];

export default function SearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const inputRef = useRef(null);
  const itemRefs = useRef([]);
  const copyTimerRef = useRef(null);
  const isLockedRef = useRef(false);
  const lockSnapshotRef = useRef(null);

  const unlockScroll = useCallback(() => {
    if (!isLockedRef.current || !lockSnapshotRef.current) return;
    const snap = lockSnapshotRef.current;
    isLockedRef.current = false;
    lockSnapshotRef.current = null;

    document.documentElement.style.overflow = snap.prevHtmlOverflow;
    document.body.style.overflow = snap.prevBodyOverflow;
    document.body.style.position = snap.prevBodyPosition;
    document.body.style.top = snap.prevBodyTop;
    document.body.style.left = snap.prevBodyLeft;
    document.body.style.right = snap.prevBodyRight;
    document.body.style.width = snap.prevBodyWidth;
    document.body.style.paddingRight = snap.prevBodyPaddingRight;

    document.documentElement.style.scrollBehavior = 'auto';
    window.scrollTo(0, snap.scrollY);
    document.documentElement.style.scrollBehavior = snap.prevHtmlScrollBehavior;
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const scrollY = window.scrollY || window.pageYOffset || 0;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    lockSnapshotRef.current = {
      scrollY,
      prevHtmlOverflow: document.documentElement.style.overflow,
      prevHtmlScrollBehavior: document.documentElement.style.scrollBehavior,
      prevBodyOverflow: document.body.style.overflow,
      prevBodyPosition: document.body.style.position,
      prevBodyTop: document.body.style.top,
      prevBodyLeft: document.body.style.left,
      prevBodyRight: document.body.style.right,
      prevBodyWidth: document.body.style.width,
      prevBodyPaddingRight: document.body.style.paddingRight,
    };
    isLockedRef.current = true;

    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = '0';
    document.body.style.right = '0';
    document.body.style.width = '100%';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    setQuery('');
    setActiveIndex(0);
    setCopiedEmail(false);

    const focusTimer = setTimeout(() => {
      inputRef.current?.focus();
    }, 10);

    return () => {
      clearTimeout(focusTimer);
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
        copyTimerRef.current = null;
      }
      unlockScroll();
    };
  }, [isOpen, unlockScroll]);

  const copyEmailToClipboard = useCallback(async () => {
    let success = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(EMAIL);
        success = true;
      }
    } catch {
      success = false;
    }

    if (!success) {
      try {
        const helper = document.createElement('textarea');
        helper.value = EMAIL;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        success = document.execCommand('copy');
        document.body.removeChild(helper);
      } catch {
        success = false;
      }
    }

    setCopiedEmail(true);
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => {
      setCopiedEmail(false);
    }, 2200);
  }, []);

  const allItems = useMemo(() => {
    const quickActionItems = [
      {
        key: 'action-copy-email',
        group: 'Quick Actions',
        action: 'copy-email',
        title: 'Copy Email Address',
        hintText: EMAIL,
        iconBg: 'bg-emerald-500/10 border-emerald-500/25 text-emerald-700 dark:text-emerald-400',
        keywords: `copy email address mail ${EMAIL} quick actions`,
      },
      {
        key: 'action-view-resume',
        group: 'Quick Actions',
        action: 'view-resume',
        title: 'View Resume (PDF)',
        external: true,
        icon: <FileTextIcon className="w-4 h-4" />,
        iconBg: 'bg-amber-500/10 border-amber-500/25 text-amber-700 dark:text-amber-400',
        keywords: 'view resume pdf cv download quick actions',
      },
      {
        key: 'action-toggle-theme',
        group: 'Quick Actions',
        action: 'toggle-theme',
        title: 'Toggle Theme',
        icon: <MoonIcon className="w-4 h-4" />,
        iconBg: 'bg-indigo-500/10 border-indigo-500/25 text-indigo-700 dark:text-indigo-400',
        keywords: 'toggle theme dark light mode appearance color scheme',
      },
    ];

    const projectItems = projects.map((project, index) => ({
      key: `project-${index}`,
      group: 'Projects & Works',
      action: 'open-project',
      projectIndex: index,
      title: project.title,
      subtitle: project.tech.join(' · '),
      hasDemo: Boolean(project.video && project.video !== 'NONE'),
      icon: <CodeIcon className="w-4 h-4" />,
      iconBg: projectIconThemes[index % projectIconThemes.length],
      keywords: `${project.title} ${project.shortDesc} ${project.tech.join(' ')} live demo project works`,
    }));

    const sectionItems = [
      {
        key: 'section-home',
        group: 'Jump to Section',
        action: 'scroll',
        targetId: 'hero',
        title: 'Home',
        icon: <HomeIcon className="w-4 h-4" />,
        keywords: 'home hero retro crt top intro parv shah',
      },
      {
        key: 'section-skills',
        group: 'Jump to Section',
        action: 'scroll',
        targetId: 'skills',
        title: 'Technical Skills',
        icon: <LayersIcon className="w-4 h-4" />,
        keywords: 'skills tech stack python sql react fastapi pandas numpy',
      },
      {
        key: 'section-projects',
        group: 'Jump to Section',
        action: 'scroll',
        targetId: 'projects',
        title: 'Featured Projects',
        icon: <CodeIcon className="w-4 h-4" />,
        keywords: 'featured projects work portfolio showcase',
      },
      {
        key: 'section-experience',
        group: 'Jump to Section',
        action: 'scroll',
        targetId: 'experience',
        title: 'Work Experience',
        icon: <BriefcaseIcon className="w-4 h-4" />,
        keywords: 'work experience internship promount python developer',
      },
      {
        key: 'section-education',
        group: 'Jump to Section',
        action: 'scroll',
        targetId: 'about',
        title: 'Education',
        icon: <BookIcon className="w-4 h-4" />,
        keywords: 'education background about btech cse lj institute spi school',
      },
      {
        key: 'section-contact',
        group: 'Jump to Section',
        action: 'scroll',
        targetId: 'contact',
        title: 'Contact',
        icon: <MailIcon className="w-4 h-4" />,
        keywords: 'contact email phone location ahmedabad get in touch',
      },
      {
        key: 'section-leave-message',
        group: 'Jump to Section',
        action: 'focus-contact-form',
        targetId: 'contact-name',
        title: 'Leave a Message',
        icon: <MessageSquareIcon className="w-4 h-4" />,
        keywords: 'leave a message contact form send inquiry',
      },
    ];

    const socialItems = [
      {
        key: 'social-github',
        group: 'Socials & Profiles',
        action: 'external',
        url: GITHUB_URL,
        title: 'GitHub Profile',
        handle: '(@parvvcodes)',
        external: true,
        icon: <GitHubIcon className="w-4 h-4" />,
        iconBg: 'bg-light-elevated dark:bg-dark-elevated border-light-border-strong dark:border-dark-border-strong text-ink-primary dark:text-ink-dark-primary',
        keywords: 'github profile parvvcodes code repos social',
      },
      {
        key: 'social-linkedin',
        group: 'Socials & Profiles',
        action: 'external',
        url: LINKEDIN_URL,
        title: 'LinkedIn Profile',
        handle: '(in/parv-shah-778872305)',
        external: true,
        icon: <LinkedInIcon className="w-4 h-4" />,
        iconBg: 'bg-[#0A66C2]/10 dark:bg-[#0A66C2]/15 border-[#0A66C2]/25 dark:border-[#0A66C2]/30 text-[#0A66C2] dark:text-[#3897F0]',
        keywords: 'linkedin profile connect network social',
      },
      {
        key: 'social-x',
        group: 'Socials & Profiles',
        action: 'external',
        url: X_URL,
        title: 'X / Twitter',
        handle: '(@parv_shah25853)',
        external: true,
        icon: <XSocialIcon className="w-4 h-4" />,
        iconBg: 'bg-light-elevated dark:bg-dark-elevated border-light-border-strong dark:border-dark-border-strong text-ink-primary dark:text-ink-dark-primary',
        keywords: 'x twitter profile parv_shah25853 social',
      },
    ];

    return [...quickActionItems, ...projectItems, ...sectionItems, ...socialItems];
  }, []);

  const filteredItems = useMemo(() => {
    const q = query.trim();
    if (!q) return allItems;
    return allItems.filter((item) =>
      matchesQuery(`${item.title} ${item.subtitle ?? ''} ${item.handle ?? ''} ${item.keywords}`, q)
    );
  }, [allItems, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    const activeEl = itemRefs.current[activeIndex];
    if (activeEl) {
      activeEl.scrollIntoView({ block: 'nearest' });
    }
  }, [activeIndex, filteredItems]);

  const handleSelect = useCallback(
    (entry) => {
      if (!entry) return;

      if (entry.action === 'copy-email') {
        copyEmailToClipboard();
        return;
      }

      if (entry.action === 'view-resume') {
        unlockScroll();
        onClose();
        window.open(`${import.meta.env.BASE_URL}Parv_Shah_Resume.pdf`, '_blank', 'noopener,noreferrer');
        return;
      }

      if (entry.action === 'toggle-theme') {
        const isDark = document.documentElement.classList.toggle('dark');
        document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
        try {
          localStorage.setItem('theme', isDark ? 'dark' : 'light');
        } catch {}
        window.dispatchEvent(
          new CustomEvent('portfolio:theme-change', { detail: { isDark } })
        );
        unlockScroll();
        onClose();
        return;
      }

      if (entry.action === 'external') {
        unlockScroll();
        onClose();
        window.open(entry.url, '_blank', 'noopener,noreferrer');
        return;
      }

      unlockScroll();
      onClose();

      if (entry.action === 'open-project') {
        requestAnimationFrame(() => {
          const el = document.getElementById('projects');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
          window.dispatchEvent(
            new CustomEvent('portfolio:open-project', {
              detail: { index: entry.projectIndex },
            })
          );
        });
        return;
      }

      if (entry.action === 'focus-contact-form') {
        requestAnimationFrame(() => {
          const inputEl = document.getElementById('contact-name');
          const sectionEl = document.getElementById('contact');
          if (inputEl) {
            inputEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
            setTimeout(() => inputEl.focus({ preventScroll: true }), 350);
          } else if (sectionEl) {
            sectionEl.scrollIntoView({ behavior: 'smooth' });
          }
        });
        return;
      }

      if (entry.action === 'scroll') {
        requestAnimationFrame(() => {
          const el = document.getElementById(entry.targetId);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        });
      }
    },
    [copyEmailToClipboard, onClose, unlockScroll]
  );

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filteredItems.length > 0 ? (prev + 1) % filteredItems.length : 0
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filteredItems.length > 0
            ? (prev - 1 + filteredItems.length) % filteredItems.length
            : 0
        );
      } else if (e.key === 'Enter' && filteredItems[activeIndex]) {
        e.preventDefault();
        handleSelect(filteredItems[activeIndex]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, filteredItems, activeIndex, handleSelect]);

  if (!isOpen) return null;

  const flatIndexMap = new Map(filteredItems.map((item, idx) => [item.key, idx]));

  const renderItem = (entry) => {
    const flatIdx = flatIndexMap.get(entry.key) ?? 0;
    const isActive = flatIdx === activeIndex;
    const isCopyRow = entry.action === 'copy-email';

    return (
      <button
        key={entry.key}
        ref={(el) => {
          itemRefs.current[flatIdx] = el;
        }}
        type="button"
        onMouseEnter={() => setActiveIndex(flatIdx)}
        onClick={() => handleSelect(entry)}
        className={`group w-full min-h-[44px] text-left px-2.5 sm:px-3 py-2 rounded-xl flex items-center gap-3 transition-colors duration-150 focus:outline-none ${
          isActive
            ? 'bg-light-elevated dark:bg-dark-elevated text-ink-primary dark:text-ink-dark-primary'
            : 'bg-transparent text-ink-secondary dark:text-ink-dark-secondary hover:bg-light-elevated/60 dark:hover:bg-dark-elevated/60'
        }`}
      >
        {/* Left-aligned Icon */}
        {entry.group === 'Jump to Section' ? (
          <span className="w-8 h-8 rounded-lg bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border shrink-0 flex items-center justify-center text-ink-secondary dark:text-ink-dark-secondary">
            {entry.icon}
          </span>
        ) : (
          <span
            className={`w-8 h-8 rounded-lg border shrink-0 flex items-center justify-center ${entry.iconBg}`}
          >
            {isCopyRow ? (
              copiedEmail ? (
                <CheckIcon className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <CopyIcon className="w-4 h-4" />
              )
            ) : (
              entry.icon
            )}
          </span>
        )}

        {/* Center Title & Optional Subtitle / Handle */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-sm font-medium text-ink-primary dark:text-ink-dark-primary truncate">
              {entry.title}
            </span>
            {entry.handle && (
              <span className="hidden sm:inline text-xs font-mono text-ink-muted dark:text-ink-dark-muted truncate">
                {entry.handle}
              </span>
            )}
          </div>
          {entry.subtitle && (
            <p className="text-xs text-ink-secondary dark:text-ink-dark-secondary truncate mt-0.5">
              {entry.subtitle}
            </p>
          )}
          {entry.handle && (
            <p className="sm:hidden text-[11px] font-mono text-ink-muted dark:text-ink-dark-muted truncate mt-0.5">
              {entry.handle}
            </p>
          )}
          {isCopyRow && !copiedEmail && (
            <p className="sm:hidden text-[11px] font-mono text-ink-muted dark:text-ink-dark-muted truncate mt-0.5">
              {entry.hintText}
            </p>
          )}
        </div>

        {/* Right-aligned Hints / Badges / Icons */}
        <div className="flex items-center gap-2 shrink-0 ml-2">
          {isCopyRow && (
            <>
              {copiedEmail ? (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium border border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                  <CheckIcon className="w-3 h-3" />
                  <span>Copied!</span>
                </span>
              ) : null}
              <span className="hidden sm:inline text-xs font-mono text-ink-muted dark:text-ink-dark-muted">
                {entry.hintText}
              </span>
            </>
          )}

          {entry.hasDemo && (
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium border border-emerald-500/45 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
              Live Demo
            </span>
          )}

          {entry.external && (
            <ArrowUpRightIcon className="w-4 h-4 text-ink-muted dark:text-ink-dark-muted group-hover:text-ink-primary dark:group-hover:text-ink-dark-primary" />
          )}
        </div>
      </button>
    );
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center px-3 sm:px-4 pt-14 sm:pt-20 pb-6 bg-black/50 dark:bg-black/65 backdrop-blur-md overscroll-contain"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search sections and projects"
    >
      <div
        className="w-full max-w-2xl bg-light-surface dark:bg-dark-surface border border-light-border-strong dark:border-dark-border-strong rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Search Bar */}
        <div className="flex items-center gap-3 px-4 h-14 bg-light-bg dark:bg-dark-bg border-b border-light-border dark:border-dark-border">
          <SearchIcon className="w-4 h-4 shrink-0 text-ink-muted dark:text-ink-dark-muted" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command, project, section, or link..."
            aria-label="Search sections and projects"
            className="w-full min-w-0 bg-transparent text-base sm:text-sm text-ink-primary dark:text-ink-dark-primary placeholder:text-ink-muted dark:placeholder:text-ink-dark-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-11 h-11 sm:w-8 sm:h-8 shrink-0 rounded-lg border border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface flex items-center justify-center text-ink-secondary dark:text-ink-dark-secondary hover:bg-light-elevated dark:hover:bg-dark-elevated hover:text-ink-primary dark:hover:text-ink-dark-primary transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:focus-visible:ring-accent-dark"
          >
            <CloseIcon className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Command Groups */}
        <div className="max-h-[62vh] overflow-y-auto overscroll-contain p-2 sm:p-2.5 space-y-4">
          {filteredItems.length === 0 ? (
            <div className="py-12 px-4 text-center text-sm text-ink-muted dark:text-ink-dark-muted">
              No matching commands, projects, or sections
            </div>
          ) : (
            GROUPS.map((groupName) => {
              const items = filteredItems.filter((item) => item.group === groupName);
              if (items.length === 0) return null;
              return (
                <div key={groupName}>
                  <p className="px-3 pb-1.5 pt-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-muted dark:text-ink-dark-muted">
                    {groupName}
                  </p>
                  <div className="space-y-0.5">{items.map(renderItem)}</div>
                </div>
              );
            })
          )}
        </div>

        {/* Bottom Status / Keyboard Bar */}
        <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-t border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-xs text-ink-muted dark:text-ink-dark-muted">
          <div className="hidden sm:flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <kbd className="px-1.5 py-0.5 rounded bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border font-mono text-[11px] text-ink-secondary dark:text-ink-dark-secondary">
                ↑↓
              </kbd>
              Navigate
            </span>
            <span className="inline-flex items-center gap-1.5">
              <kbd className="px-1.5 py-0.5 rounded bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border font-mono text-[11px] text-ink-secondary dark:text-ink-dark-secondary">
                ↵
              </kbd>
              Select
            </span>
            <span className="inline-flex items-center gap-1.5">
              <kbd className="px-1.5 py-0.5 rounded bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border font-mono text-[11px] text-ink-secondary dark:text-ink-dark-secondary">
                Esc
              </kbd>
              Close
            </span>
          </div>

          <div
            role="status"
            aria-live="polite"
            className="sm:ml-auto flex items-center gap-2 min-h-[20px]"
          >
            {copiedEmail ? (
              <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 font-medium">
                <CheckIcon className="w-3.5 h-3.5" />
                <span>Copied {EMAIL}</span>
              </span>
            ) : (
              <span className="sm:hidden text-[11px] text-ink-muted dark:text-ink-dark-muted font-mono">
                Tap an item to run or jump
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
