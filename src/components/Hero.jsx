import { useState, useEffect, useRef } from 'react';
import RetroCRT from './RetroCRT.jsx';
import {
  ArrowRightIcon,
  ChevronDownIcon,
  FileTextIcon,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  XIcon,
  MailIcon,
} from './Icons.jsx';

const socialLinks = [
  {
    id: 'github',
    href: 'https://github.com/parvvcodes',
    label: 'GitHub Profile',
    external: true,
    Icon: GitHubIcon,
    activeClass: 'text-[#181717] dark:text-[#FFFFFF]',
    interactionClass:
      'hover:text-[#181717] dark:hover:text-[#FFFFFF] active:text-[#181717] dark:active:text-[#FFFFFF] focus:text-[#181717] dark:focus:text-[#FFFFFF]',
  },
  {
    id: 'linkedin',
    href: 'https://www.linkedin.com/in/parv-shah-778872305/',
    label: 'LinkedIn Profile',
    external: true,
    Icon: LinkedInIcon,
    activeClass: 'text-[#0A66C2]',
    interactionClass:
      'hover:text-[#0A66C2] dark:hover:text-[#0A66C2] active:text-[#0A66C2] dark:active:text-[#0A66C2] focus:text-[#0A66C2] dark:focus:text-[#0A66C2]',
  },
  {
    id: 'x',
    href: 'https://x.com/parv_shah25853?s=11',
    label: 'X Profile',
    external: true,
    Icon: XIcon,
    activeClass: 'text-[#000000] dark:text-[#FFFFFF]',
    interactionClass:
      'hover:text-[#000000] dark:hover:text-[#FFFFFF] active:text-[#000000] dark:active:text-[#FFFFFF] focus:text-[#000000] dark:focus:text-[#FFFFFF]',
  },
  {
    id: 'email',
    href: 'mailto:shahparv100@gmail.com',
    label: 'Email Parv Shah',
    external: false,
    Icon: MailIcon,
    activeClass: 'text-[#EA4335]',
    interactionClass:
      'hover:text-[#EA4335] dark:hover:text-[#EA4335] active:text-[#EA4335] dark:active:text-[#EA4335] focus:text-[#EA4335] dark:focus:text-[#EA4335]',
  },
];

export default function Hero() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [activeSocial, setActiveSocial] = useState(null);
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
    <section
      id="hero"
      className="hero-screen-fit w-full flex flex-col justify-center pt-4 pb-36 sm:pt-8 sm:pb-32 lg:flex-row lg:items-center lg:min-h-[calc(100vh-4rem)] lg:py-16 bg-transparent"
    >
      <div className="w-full max-w-6xl mx-auto px-5 sm:px-8 hero-enter">
        <div className="flex flex-col items-center text-center gap-3 sm:gap-4 lg:grid lg:grid-cols-12 lg:gap-10 lg:items-center lg:text-left">
          {/* Left: Identity, Value Proposition, Actions */}
          <div className="contents lg:block lg:col-span-5">
            <div className="order-1 lg:order-none inline-flex items-center justify-center lg:justify-start gap-2 text-xs font-mono text-ink-secondary dark:text-ink-dark-secondary lg:mb-6">
              <span
                className="w-1.5 h-1.5 rounded-full bg-accent dark:bg-accent-dark shrink-0"
                aria-hidden="true"
              />
              <span>Computer Science Undergraduate</span>
            </div>

            <h1 className="order-2 lg:order-none text-4xl font-bold tracking-tight sm:text-5xl lg:text-[62px] lg:font-medium lg:tracking-[-0.03em] leading-[1.04] text-ink-primary dark:text-ink-dark-primary">
              Parv Shah
            </h1>

            <p className="order-3 lg:order-none max-w-md text-[15px] leading-relaxed text-balance text-ink-secondary dark:text-zinc-400 lg:text-[18px] lg:leading-[1.6] lg:max-w-[30rem] lg:mt-5 lg:text-wrap lg:dark:text-ink-dark-secondary">
              Turning raw data into actionable insights and intelligent solutions using Python, SQL, and machine learning.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="order-5 lg:order-none flex items-center justify-center gap-3 w-full max-w-[320px] lg:justify-start lg:max-w-none lg:mt-8">
              <a
                href="#projects"
                className="group h-11 sm:h-12 px-5 sm:px-6 rounded-lg bg-accent hover:bg-accent-hover dark:bg-ink-dark-primary dark:hover:bg-white text-light-surface dark:text-dark-bg font-medium text-sm sm:text-[15px] inline-flex items-center justify-center gap-2 whitespace-nowrap shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-colors duration-150 ease-craft active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:focus-visible:ring-accent-dark"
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
                  className="h-11 sm:h-12 px-4 sm:px-5 rounded-lg border border-light-border-strong dark:border-dark-border-strong bg-light-surface/65 dark:bg-black/20 backdrop-blur-[2px] hover:bg-light-elevated dark:hover:bg-black/40 text-ink-primary dark:text-ink-dark-primary font-medium text-sm sm:text-[15px] inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors duration-150 ease-craft active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:focus-visible:ring-accent-dark"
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
            <div className="order-6 lg:order-none flex flex-wrap items-center justify-center gap-6 lg:justify-start lg:gap-5 sm:mt-1 lg:mt-4">
              {socialLinks.map(({ id, href, label, external, Icon, activeClass, interactionClass }) => (
                <a
                  key={id}
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  aria-label={label}
                  onClick={() => setActiveSocial(id)}
                  className={`min-h-[40px] sm:min-h-[44px] lg:min-h-0 inline-flex items-center justify-center transition-colors duration-200 py-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:focus-visible:ring-accent-dark ${
                    activeSocial === id
                      ? activeClass
                      : `text-ink-secondary dark:text-ink-dark-secondary ${interactionClass}`
                  }`}
                >
                  <Icon className="w-[18px] h-[18px] shrink-0" />
                </a>
              ))}
            </div>
          </div>

          {/* Right: Interactive Vintage CRT Television */}
          <div className="order-4 lg:order-none lg:col-span-7 w-full h-auto max-w-[350px] sm:max-w-[420px] md:max-w-[460px] mx-auto px-3 sm:px-0 my-1 sm:my-2 lg:max-w-none lg:px-0 lg:my-0">
            <RetroCRT prefersReducedMotion={prefersReducedMotion} />
          </div>
        </div>
      </div>
    </section>
  );
}
