import { useState, useEffect, useRef } from 'react';
import RetroCRT from './RetroCRT.jsx';
import {
  ArrowRightIcon,
  ChevronDownIcon,
  FileTextIcon,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from './Icons.jsx';

export default function Hero() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const resumeMenuRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (e) => setPrefersReducedMotion(e.matches);
    setPrefersReducedMotion(mediaQuery.matches);
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }
    mediaQuery.addListener(handleChange);
    return () => mediaQuery.removeListener(handleChange);
  }, []);

  useEffect(() => {
    if (!resumeOpen) return;
    const handleClickOutside = (e) => {
      if (resumeMenuRef.current && !resumeMenuRef.current.contains(e.target)) {
        setResumeOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === 'Escape') setResumeOpen(false);
    };
    document.addEventListener('pointerdown', handleClickOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('pointerdown', handleClickOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [resumeOpen]);

  return (
    <section id="hero" className="w-full py-8 sm:py-12 lg:min-h-[calc(100vh-4rem)] lg:flex lg:items-center lg:py-16">
      <div className="w-full max-w-6xl mx-auto px-5 sm:px-8 hero-enter">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Identity, Value Proposition, Actions */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-ink-secondary dark:text-ink-dark-secondary mb-4 sm:mb-6">
              <span
                className="w-1.5 h-1.5 rounded-full bg-accent dark:bg-accent-dark shrink-0"
                aria-hidden="true"
              />
              <span>Computer Science Undergraduate</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[62px] font-medium tracking-[-0.03em] leading-[1.04] text-ink-primary dark:text-ink-dark-primary">
              Parv Shah
            </h1>

            <p className="text-base sm:text-[18px] text-ink-secondary dark:text-ink-dark-secondary max-w-[30rem] mt-5 leading-[1.6]">
              Turning raw data into actionable insights and intelligent solutions using Python, SQL, and machine learning.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-wrap items-center gap-3 mt-8">
              <a
                href="#projects"
                className="group h-11 sm:h-12 px-5 sm:px-6 rounded-lg bg-accent hover:bg-accent-hover dark:bg-ink-dark-primary dark:hover:bg-white text-light-surface dark:text-dark-bg font-medium text-sm sm:text-[15px] inline-flex items-center gap-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-colors duration-150 ease-craft active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:focus-visible:ring-accent-dark"
              >
                View projects
                <ArrowRightIcon className="w-4 h-4 transition-transform duration-150 ease-craft group-hover:translate-x-0.5" />
              </a>

              <div ref={resumeMenuRef} className="relative">
                <button
                  type="button"
                  onClick={() => setResumeOpen((prev) => !prev)}
                  aria-expanded={resumeOpen}
                  aria-haspopup="true"
                  className="h-11 sm:h-12 px-4 sm:px-5 rounded-lg border border-light-border-strong dark:border-dark-border-strong bg-light-surface dark:bg-dark-surface hover:bg-light-elevated dark:hover:bg-dark-elevated text-ink-primary dark:text-ink-dark-primary font-medium text-sm sm:text-[15px] inline-flex items-center gap-2 transition-colors duration-150 ease-craft active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:focus-visible:ring-accent-dark"
                >
                  Resume
                  <ChevronDownIcon
                    className={`w-4 h-4 text-ink-muted dark:text-ink-dark-muted transition-transform duration-150 ease-craft ${resumeOpen ? 'rotate-180' : ''
                      }`}
                  />
                </button>

                <div
                  aria-hidden={!resumeOpen}
                  className={`absolute top-full right-0 sm:left-0 sm:right-auto mt-2 w-48 max-w-[calc(100vw-2rem)] p-1.5 bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-xl shadow-lg transition-[opacity,transform] duration-150 ease-craft z-20 ${resumeOpen
                    ? 'opacity-100 translate-y-0 pointer-events-auto visible'
                    : 'opacity-0 -translate-y-1 pointer-events-none invisible'
                    }`}
                >
                  <a
                    href={`${import.meta.env.BASE_URL}Parv_Shah_Resume.pdf`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setResumeOpen(false)}
                    className="min-h-[44px] sm:min-h-[36px] px-3 rounded-lg flex items-center gap-2.5 text-sm text-ink-primary dark:text-ink-dark-primary hover:bg-light-elevated dark:hover:bg-dark-elevated transition-colors duration-150"
                  >
                    <FileTextIcon className="w-4 h-4 text-ink-muted dark:text-ink-dark-muted shrink-0" />
                    <span>View resume</span>
                  </a>
                  <a
                    href={`${import.meta.env.BASE_URL}Parv_Shah_Resume.pdf`}
                    download="Parv_Shah_Resume.pdf"
                    onClick={() => setResumeOpen(false)}
                    className="min-h-[44px] sm:min-h-[36px] px-3 rounded-lg flex items-center gap-2.5 text-sm text-ink-primary dark:text-ink-dark-primary hover:bg-light-elevated dark:hover:bg-dark-elevated transition-colors duration-150"
                  >
                    <DownloadIcon className="w-4 h-4 text-ink-muted dark:text-ink-dark-muted shrink-0" />
                    <span>Download PDF</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Quiet Social Links */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-light-border dark:border-dark-border">
              <a
                href="https://github.com/parvvcodes"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="group min-h-[44px] sm:min-h-0 inline-flex items-center gap-2 text-sm text-ink-secondary dark:text-ink-dark-secondary hover:text-ink-primary dark:hover:text-ink-dark-primary transition-colors duration-200 py-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:focus-visible:ring-accent-dark"
              >
                <GitHubIcon className="w-4 h-4 shrink-0 transition-colors duration-200 ease-craft group-hover:text-[#181717] dark:group-hover:text-[#FFFFFF] group-focus-visible:text-[#181717] dark:group-focus-visible:text-[#FFFFFF]" />
                <span>GitHub</span>
              </a>
              <span className="text-light-border-strong dark:text-dark-border-strong" aria-hidden="true">
                /
              </span>
              <a
                href="https://www.linkedin.com/in/parv-shah-778872305/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="group min-h-[44px] sm:min-h-0 inline-flex items-center gap-2 text-sm text-ink-secondary dark:text-ink-dark-secondary hover:text-ink-primary dark:hover:text-ink-dark-primary transition-colors duration-200 py-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:focus-visible:ring-accent-dark"
              >
                <LinkedInIcon className="w-4 h-4 shrink-0 transition-colors duration-200 ease-craft group-hover:text-[#0A66C2]" />
                <span>LinkedIn</span>
              </a>
              <span className="text-light-border-strong dark:text-dark-border-strong" aria-hidden="true">
                /
              </span>
              <a
                href="mailto:shahparv100@gmail.com"
                aria-label="Email Parv Shah"
                className="group min-h-[44px] sm:min-h-0 inline-flex items-center gap-2 text-sm text-ink-secondary dark:text-ink-dark-secondary hover:text-ink-primary dark:hover:text-ink-dark-primary transition-colors duration-200 py-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:focus-visible:ring-accent-dark"
              >
                <MailIcon className="w-4 h-4 shrink-0 transition-colors duration-200 ease-craft group-hover:text-[#EA4335] group-focus-visible:text-[#EA4335]" />
                <span>Email</span>
              </a>
            </div>
          </div>

          {/* Right: Interactive Vintage CRT Television */}
          <div className="lg:col-span-7">
            <RetroCRT prefersReducedMotion={prefersReducedMotion} />
          </div>
        </div>
      </div>
    </section>
  );
}
