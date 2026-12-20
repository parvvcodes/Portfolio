import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { projects } from './Projects.jsx';
import { SearchIcon, CloseIcon, CodeIcon } from './Icons.jsx';

export default function SearchModal({ isOpen, onClose, navItems }) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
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
    const focusTimer = setTimeout(() => {
      inputRef.current?.focus();
    }, 10);

    return () => {
      clearTimeout(focusTimer);
      unlockScroll();
    };
  }, [isOpen, unlockScroll]);

  const allItems = useMemo(() => {
    const sectionEntries = navItems.map((item) => ({
      type: 'Section',
      key: `section-${item.id}`,
      sectionId: item.id,
      title: item.label,
      subtitle: `Jump to ${item.label} section`,
      keywords: `${item.label} ${item.id}`.toLowerCase(),
      icon: item.icon,
    }));

    const projectEntries = projects.map((project, index) => ({
      type: 'Project',
      key: `project-${index}`,
      projectIndex: index,
      title: project.title,
      subtitle: project.shortDesc,
      tags: project.tech,
      keywords: `${project.title} ${project.shortDesc} ${project.description} ${project.tech.join(' ')}`.toLowerCase(),
    }));

    return [...sectionEntries, ...projectEntries];
  }, [navItems]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems;
    return allItems.filter((item) => item.keywords.includes(q));
  }, [allItems, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const handleSelect = useCallback(
    (entry) => {
      unlockScroll();
      onClose();

      if (entry.type === 'Section') {
        requestAnimationFrame(() => {
          const el = document.getElementById(entry.sectionId);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        });
      } else if (entry.type === 'Project') {
        requestAnimationFrame(() => {
          const el = document.getElementById('projects');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
          window.dispatchEvent(
            new CustomEvent('portfolio:open-project', {
              detail: { index: entry.projectIndex },
            })
          );
        });
      }
    },
    [onClose, unlockScroll]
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

  const sectionResults = filteredItems.filter((item) => item.type === 'Section');
  const projectResults = filteredItems.filter((item) => item.type === 'Project');

  const renderItem = (entry) => {
    const flatIdx = filteredItems.findIndex((x) => x.key === entry.key);
    const isActive = flatIdx === activeIndex;

    return (
      <button
        key={entry.key}
        type="button"
        onMouseEnter={() => setActiveIndex(flatIdx)}
        onClick={() => handleSelect(entry)}
        className={`w-full text-left px-3 py-2.5 rounded-lg flex items-start gap-2.5 transition-colors duration-150 ease-craft ${
          isActive
            ? 'bg-light-elevated dark:bg-dark-elevated text-ink-primary dark:text-ink-dark-primary'
            : 'text-ink-secondary dark:text-ink-dark-secondary hover:bg-light-elevated/60 dark:hover:bg-dark-elevated/60'
        }`}
      >
        <span className="w-5 h-5 mt-0.5 shrink-0 flex items-center justify-center text-ink-muted dark:text-ink-dark-muted">
          {entry.icon ? entry.icon : <CodeIcon className="w-4 h-4" />}
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <span className="font-medium text-sm text-ink-primary dark:text-ink-dark-primary truncate">
              {entry.title}
            </span>
            <span className="shrink-0 text-xs font-mono text-ink-muted dark:text-ink-dark-muted">
              {entry.type}
            </span>
          </div>
          <p className="text-[13px] text-ink-secondary dark:text-ink-dark-secondary mt-0.5 line-clamp-1">
            {entry.subtitle}
          </p>
          {entry.tags && entry.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-2">
              {entry.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-mono px-2 py-0.5 rounded bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border text-ink-secondary dark:text-ink-dark-secondary"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </button>
    );
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-16 sm:pt-24 pb-6 bg-black/50 dark:bg-black/70 backdrop-blur-sm overscroll-contain"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search sections and projects"
    >
      <div
        className="w-full max-w-xl bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-2xl shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 h-14 sm:h-12 border-b border-light-border dark:border-dark-border">
          <SearchIcon className="w-4 h-4 shrink-0 text-ink-muted dark:text-ink-dark-muted" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search"
            aria-label="Search sections and projects"
            className="w-full bg-transparent text-base sm:text-sm text-ink-primary dark:text-ink-dark-primary placeholder:text-ink-muted dark:placeholder:text-ink-dark-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-11 h-11 sm:w-8 sm:h-8 shrink-0 rounded-lg border border-light-border dark:border-dark-border flex items-center justify-center text-ink-muted dark:text-ink-dark-muted hover:bg-light-elevated dark:hover:bg-dark-elevated hover:text-ink-primary dark:hover:text-ink-dark-primary transition-colors duration-150"
          >
            <CloseIcon className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto overscroll-contain p-2 space-y-4">
          {filteredItems.length === 0 ? (
            <div className="py-10 text-center text-sm text-ink-muted dark:text-ink-dark-muted">
              No matching sections or projects
            </div>
          ) : (
            <>
              {sectionResults.length > 0 && (
                <div>
                  <p className="px-3 py-1.5 text-xs font-medium text-ink-muted dark:text-ink-dark-muted">
                    Sections
                  </p>
                  <div className="space-y-0.5">{sectionResults.map(renderItem)}</div>
                </div>
              )}

              {projectResults.length > 0 && (
                <div>
                  <p className="px-3 py-1.5 text-xs font-medium text-ink-muted dark:text-ink-dark-muted">
                    Projects
                  </p>
                  <div className="space-y-0.5">{projectResults.map(renderItem)}</div>
                </div>
              )}
            </>
          )}
        </div>

        <div className="hidden sm:flex items-center justify-between px-4 py-2.5 border-t border-light-border dark:border-dark-border bg-light-bg/70 dark:bg-dark-bg/70 text-xs text-ink-muted dark:text-ink-dark-muted">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <kbd className="px-1.5 py-0.5 rounded bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border font-mono text-xs">
                ↑↓
              </kbd>
              Navigate
            </span>
            <span className="inline-flex items-center gap-1.5">
              <kbd className="px-1.5 py-0.5 rounded bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border font-mono text-xs">
                Enter
              </kbd>
              Open
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5">
            <kbd className="px-1.5 py-0.5 rounded bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border font-mono text-xs">
              Esc
            </kbd>
            Close
          </span>
        </div>
      </div>
    </div>
  );
}
