import { useState, useRef, useEffect } from 'react';
import Modal from 'react-modal';
import {
  GitHubIcon,
  PlayIcon,
  CloseIcon,
  ArrowUpRightIcon,
  CheckIcon,
} from './Icons.jsx';

export const projects = [
  {
    title: 'RepoLens - GitHub Repository Intelligence Platform',
    shortDesc:
      'Health scanner for software projects that analyzes Git history for bug hotspots, PR risks, and developer insights.',
    description:
      'A health scanner for software projects. RepoLens analyzes Git history to predict bug hotspots, assess PR risks, profile developer skillsets, and audit commit quality—turning repository data into clear, explainable insights through an interactive CLI, FastAPI backend, and React dashboard.',
    features: [
      'Recency-weighted Bug Hotspot Predictor with plain-English risk explanations',
      'Commit Message Quality Analyzer & per-user Developer Skill Profiler',
      'PR Review Assistant with diff-similarity engine & GitHub webhook integration',
      'Pluggable LLM support (LM Studio, Claude, OpenAI, Gemini) with optional offline mode',
      'FastAPI backend with background jobs, MongoDB/PostgreSQL storage, and React + Recharts UI',
    ],
    tech: ['Python', 'FastAPI', 'React', 'MongoDB', 'XGBoost', 'LLM'],
    github: 'https://github.com/parvvcodes/RepoLens',
    video: 'https://drive.google.com/file/d/1aSdpGYktbHd1W1OKkJOQ-o5WhjoDVb1m/preview',
    image: './projects/repolens.jpg',
    imageAlt: 'RepoLens dashboard showing Git repository health and bug hotspot analytics',
  },
  {
    title: 'CSV DataLens - CSV Analytics Dashboard',
    shortDesc:
      'Interactive CSV analytics dashboard built with Streamlit for data exploration, visualization, cleaning, and PDF report generation.',
    description:
      'An interactive, dark-themed CSV analytics dashboard built with Streamlit that transforms raw CSV files into actionable insights—featuring dataset preview, summary statistics, live search, one-click data cleaning, interactive Plotly visualizations, a composite data completeness score, and automated ReportLab PDF reports.',
    features: [
      'Dataset preview & summary statistics (row/column counts, missing values, duplicates, memory usage)',
      'Live dataset search with real-time highlighted results',
      'One-click data cleaning (drop nulls, remove duplicates, smart imputation, IQR outlier removal)',
      'Interactive Plotly charts (Line, Scatter, Bar, Histogram, Pie, Correlation Heatmap)',
      'Composite Data Completeness Score (0–100) & automated ReportLab PDF report export',
    ],
    tech: ['Python', 'Streamlit', 'Pandas', 'Plotly'],
    github: 'https://github.com/parvvcodes/csv-datalens',
    video: 'https://drive.google.com/file/d/14MpC9Yx4vQOMjrwFLI42NxiXq_1NO1dZ/preview',
    image: './projects/csvdatalens.jpg',
    imageAlt: 'CSV DataLens Streamlit dashboard displaying dataset statistics and Plotly charts',
  },
];

const hasDemo = (video) => Boolean(video && video !== 'NONE');

Modal.setAppElement('#root');

function ProjectCard({ project, index, onOpenModal }) {
  const indexLabel = String(index + 1).padStart(2, '0');

  return (
    <article
      onClick={() => onOpenModal(project)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpenModal(project);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`Open details for ${project.title}`}
      className="group p-2 rounded-2xl bg-light-surface/65 dark:bg-black/20 backdrop-blur-[2px] border border-light-border dark:border-dark-border hover:border-light-border-strong dark:hover:border-dark-border-strong transition-colors duration-150 ease-craft cursor-pointer grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-stretch focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:focus-visible:ring-accent-dark"
    >
      {/* Preview Frame */}
      <div className="lg:col-span-5 rounded-xl overflow-hidden bg-light-elevated dark:bg-dark-elevated border border-light-border dark:border-dark-border aspect-[16/10] lg:aspect-auto lg:min-h-[240px]">
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Project Content */}
      <div className="lg:col-span-7 p-4 sm:p-5 flex flex-col justify-between gap-5">
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-mono tabular-nums text-ink-muted dark:text-ink-dark-muted">
              Project {indexLabel}
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-ink-secondary dark:text-ink-dark-secondary group-hover:text-accent dark:group-hover:text-accent-dark transition-colors duration-150">
              <span>Details</span>
              <ArrowUpRightIcon className="w-3.5 h-3.5" />
            </span>
          </div>

          <h3 className="text-xl sm:text-2xl font-medium tracking-[-0.015em] text-ink-primary dark:text-ink-dark-primary break-words">
            {project.title}
          </h3>

          <p className="text-sm text-ink-secondary dark:text-ink-dark-secondary leading-relaxed line-clamp-2">
            {project.shortDesc}
          </p>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded bg-light-bg/50 dark:bg-black/20 border border-light-border dark:border-dark-border text-xs font-mono text-ink-secondary dark:text-zinc-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-light-border dark:border-dark-border flex flex-wrap items-center gap-4">
          <a
            href={project.github}
            onClick={(e) => e.stopPropagation()}
            target="_blank"
            rel="noopener noreferrer"
            className="group/code inline-flex items-center gap-2 text-sm font-medium text-ink-primary dark:text-ink-dark-primary transition-colors duration-200 py-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:focus-visible:ring-accent-dark"
          >
            <GitHubIcon className="w-4 h-4 shrink-0 transition-colors duration-200 ease-craft group-hover/code:text-[#181717] dark:group-hover/code:text-[#FFFFFF]" />
            <span>Code</span>
          </a>

          {hasDemo(project.video) && (
            <a
              href={project.video}
              onClick={(e) => e.stopPropagation()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-ink-secondary dark:text-ink-dark-secondary hover:text-ink-primary dark:hover:text-ink-dark-primary transition-colors duration-150 py-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:focus-visible:ring-accent-dark"
            >
              <PlayIcon className="w-4 h-4 shrink-0" />
              <span>Demo</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const scrollContainerRef = useRef(null);
  const dotsContainerRef = useRef(null);
  const rafIdRef = useRef(null);

  const isModalOpen = Boolean(modalIsOpen && selectedProject);

  const closeModal = () => {
    setModalIsOpen(false);
    setSelectedProject(null);
  };

  useEffect(() => {
    if (!isModalOpen) return;

    const scrollY = window.scrollY || window.pageYOffset || 0;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevHtmlScrollBehavior = document.documentElement.style.scrollBehavior;
    const prevBodyOverflow = document.body.style.overflow;
    const prevBodyPosition = document.body.style.position;
    const prevBodyTop = document.body.style.top;
    const prevBodyLeft = document.body.style.left;
    const prevBodyRight = document.body.style.right;
    const prevBodyWidth = document.body.style.width;
    const prevBodyPaddingRight = document.body.style.paddingRight;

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

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      document.body.style.position = prevBodyPosition;
      document.body.style.top = prevBodyTop;
      document.body.style.left = prevBodyLeft;
      document.body.style.right = prevBodyRight;
      document.body.style.width = prevBodyWidth;
      document.body.style.paddingRight = prevBodyPaddingRight;

      document.documentElement.style.scrollBehavior = 'auto';
      window.scrollTo(0, scrollY);
      document.documentElement.style.scrollBehavior = prevHtmlScrollBehavior;
    };
  }, [isModalOpen]);

  useEffect(() => {
    const handleOpenProject = (e) => {
      const idx = e?.detail?.index;
      if (typeof idx === 'number' && projects[idx]) {
        setSelectedProject(projects[idx]);
        setModalIsOpen(true);
      }
    };
    window.addEventListener('portfolio:open-project', handleOpenProject);
    return () => window.removeEventListener('portfolio:open-project', handleOpenProject);
  }, []);

  useEffect(() => {
    return () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const dotsContainer = dotsContainerRef.current;
    if (!dotsContainer) return;
    const activeDot = dotsContainer.children[activeSlide];
    if (!activeDot) return;

    if (dotsContainer.scrollWidth > dotsContainer.clientWidth) {
      const targetLeft =
        activeDot.offsetLeft - dotsContainer.clientWidth / 2 + activeDot.offsetWidth / 2;
      dotsContainer.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    }
  }, [activeSlide]);

  const handleCarouselScroll = () => {
    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
    }

    rafIdRef.current = requestAnimationFrame(() => {
      const container = scrollContainerRef.current;
      if (!container) return;

      const cards = Array.from(container.children);
      if (!cards.length) return;

      const containerCenter = container.scrollLeft + container.clientWidth / 2;
      let closestIndex = 0;
      let minDistance = Infinity;

      cards.forEach((card, index) => {
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const distance = Math.abs(containerCenter - cardCenter);
        if (distance < minDistance) {
          minDistance = distance;
          closestIndex = index;
        }
      });

      setActiveSlide((prev) => (prev !== closestIndex ? closestIndex : prev));
      rafIdRef.current = null;
    });
  };

  const scrollToSlide = (index) => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const card = container.children[index];
    if (!card) return;

    const targetLeft = card.offsetLeft - (container.clientWidth - card.offsetWidth) / 2;
    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: 'smooth',
    });
    setActiveSlide(index);
  };

  return (
    <section
      id="projects"
      className="w-full py-12 sm:py-16 lg:py-24 border-t-4 border-[#68B98E] bg-transparent"
    >
      <div className="w-full max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="mb-8 sm:mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <p className="text-xs font-mono text-ink-muted dark:text-ink-dark-muted mb-2 tabular-nums">
              03 / Projects
            </p>
            <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-ink-primary dark:text-ink-dark-primary">
              Featured work
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary dark:text-ink-dark-secondary mt-2 max-w-[36rem]">
              Full-stack applications and data tools — select any project for architecture details and walkthroughs
            </p>
          </div>
          <span className="text-xs font-mono tabular-nums text-ink-muted dark:text-ink-dark-muted shrink-0">
            {projects.length} projects
          </span>
        </div>

        {/* Desktop & Tablet Stacked Case Cards */}
        <div className="hidden md:flex flex-col gap-6">
          {projects.map((project, idx) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={idx}
              onOpenModal={(proj) => {
                setSelectedProject(proj);
                setModalIsOpen(true);
              }}
            />
          ))}
        </div>

        {/* Mobile Swipe Carousel */}
        <div className="md:hidden relative">
          <div
            ref={scrollContainerRef}
            onScroll={handleCarouselScroll}
            className="relative flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth scrollbar-hide pb-2"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {projects.map((project, idx) => (
              <div
                key={project.title}
                className="shrink-0 w-[86vw] max-w-[380px] snap-start"
                onClick={() => {
                  setSelectedProject(project);
                  setModalIsOpen(true);
                }}
              >
                <div className="p-2 rounded-2xl bg-light-surface/65 dark:bg-black/20 backdrop-blur-[2px] border border-light-border dark:border-dark-border h-full flex flex-col">
                  <div className="rounded-xl overflow-hidden bg-light-elevated dark:bg-dark-elevated border border-light-border dark:border-dark-border aspect-[16/10]">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="p-4 flex-1 flex flex-col">
                    <span className="text-xs font-mono tabular-nums text-ink-muted dark:text-ink-dark-muted mb-1">
                      Project {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3 className="text-lg font-medium text-ink-primary dark:text-ink-dark-primary mb-2 line-clamp-2 break-words">
                      {project.title}
                    </h3>
                    <p className="text-sm text-ink-secondary dark:text-ink-dark-secondary mb-4 line-clamp-2">
                      {project.shortDesc}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.tech.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded bg-light-bg/50 dark:bg-black/20 border border-light-border dark:border-dark-border text-xs font-mono text-ink-secondary dark:text-zinc-200"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.tech.length > 3 && (
                        <span className="px-2 py-0.5 rounded bg-light-bg/50 dark:bg-black/20 border border-light-border dark:border-dark-border text-xs font-mono text-ink-muted dark:text-zinc-300 tabular-nums">
                          +{project.tech.length - 3}
                        </span>
                      )}
                    </div>

                    <div className="pt-3 border-t border-light-border dark:border-dark-border flex flex-wrap items-center gap-4 text-sm mt-auto">
                      <a
                        href={project.github}
                        onClick={(e) => e.stopPropagation()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/code min-h-[44px] inline-flex items-center gap-1.5 text-ink-primary dark:text-ink-dark-primary font-medium"
                      >
                        <GitHubIcon className="w-4 h-4 transition-colors duration-200 ease-craft group-hover/code:text-[#181717] dark:group-hover/code:text-[#FFFFFF]" />
                        <span>Code</span>
                      </a>
                      {hasDemo(project.video) && (
                        <a
                          href={project.video}
                          onClick={(e) => e.stopPropagation()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[44px] inline-flex items-center gap-1.5 text-ink-secondary dark:text-ink-dark-secondary hover:text-ink-primary dark:hover:text-ink-dark-primary font-medium"
                        >
                          <PlayIcon className="w-4 h-4" />
                          <span>Demo</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div
            ref={dotsContainerRef}
            className="relative mx-auto w-fit max-w-full flex items-center gap-1 overflow-x-auto scrollbar-hide px-2 py-1 mt-4"
            role="tablist"
            aria-label="Project slides"
          >
            {projects.map((project, idx) => {
              const isActive = activeSlide === idx;
              return (
                <button
                  key={project.title}
                  type="button"
                  onClick={() => scrollToSlide(idx)}
                  aria-label={`Go to project ${idx + 1}: ${project.title}`}
                  aria-selected={isActive}
                  role="tab"
                  className="shrink-0 p-2 min-h-[44px] min-w-[32px] flex items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:focus-visible:ring-accent-dark"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-200 ease-craft ${isActive
                      ? 'w-5 bg-accent dark:bg-accent-dark'
                      : 'w-1.5 bg-light-border-strong dark:bg-dark-border-strong'
                      }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Project Detail Modal */}
      <Modal
        isOpen={isModalOpen}
        onRequestClose={closeModal}
        className="w-full max-w-4xl mx-auto my-4 sm:my-8 p-4 sm:p-6 md:p-8 bg-light-surface dark:bg-dark-surface text-ink-primary dark:text-ink-dark-primary rounded-2xl border border-light-border dark:border-dark-border shadow-2xl outline-none max-h-[90dvh] overflow-y-auto overscroll-contain touch-pan-y"
        overlayClassName="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-3 sm:p-4 overscroll-none"
      >
        {selectedProject && (
          <div className="space-y-6">
            <div className="flex justify-between items-start gap-4 pb-4 border-b border-light-border dark:border-dark-border">
              <div className="space-y-1 min-w-0">
                <p className="text-xs font-mono text-ink-muted dark:text-ink-dark-muted">
                  Project overview
                </p>
                <h2 className="text-xl sm:text-2xl font-medium tracking-[-0.015em] text-ink-primary dark:text-ink-dark-primary break-words">
                  {selectedProject.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close project details"
                className="w-11 h-11 flex items-center justify-center rounded-lg border border-light-border dark:border-dark-border text-ink-secondary dark:text-ink-dark-secondary hover:bg-light-elevated dark:hover:bg-dark-elevated hover:text-ink-primary dark:hover:text-ink-dark-primary transition-colors duration-150 shrink-0"
              >
                <CloseIcon className="w-4 h-4" />
              </button>
            </div>

            {hasDemo(selectedProject.video) && (
              <div className="rounded-xl overflow-hidden border border-light-border dark:border-dark-border bg-dark-bg">
                <div className="relative" style={{ paddingBottom: '56.25%', height: 0 }}>
                  <iframe
                    src={selectedProject.video}
                    className="absolute top-0 left-0 w-full h-full"
                    allow="autoplay"
                    allowFullScreen
                    title={`${selectedProject.title} demo video`}
                  />
                </div>
              </div>
            )}

            <p className="text-sm sm:text-base text-ink-secondary dark:text-ink-dark-secondary leading-relaxed">
              {selectedProject.description}
            </p>

            <div>
              <h3 className="text-sm font-medium text-ink-primary dark:text-ink-dark-primary mb-3">
                Key features
              </h3>
              <ul className="space-y-2 text-sm text-ink-secondary dark:text-ink-dark-secondary">
                {selectedProject.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckIcon className="w-4 h-4 mt-0.5 shrink-0 text-accent dark:text-accent-dark" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-medium text-ink-primary dark:text-ink-dark-primary mb-3">
                Technologies
              </h3>
              <div className="flex flex-wrap gap-2">
                {selectedProject.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border text-xs font-mono text-ink-secondary dark:text-ink-dark-secondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-light-border dark:border-dark-border flex flex-wrap items-center justify-between gap-3">
              <a
                href={selectedProject.github}
                target="_blank"
                rel="noopener noreferrer"
                className="h-11 w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 rounded-lg bg-accent hover:bg-accent-hover dark:bg-ink-dark-primary dark:hover:bg-white text-light-surface dark:text-dark-bg font-medium text-sm transition-colors duration-150 ease-craft"
              >
                <GitHubIcon className="w-4 h-4" />
                <span>View source code</span>
              </a>

              <button
                type="button"
                onClick={closeModal}
                className="h-11 w-full sm:w-auto px-5 rounded-lg border border-light-border-strong dark:border-dark-border-strong bg-light-bg dark:bg-dark-bg hover:bg-light-elevated dark:hover:bg-dark-elevated text-ink-primary dark:text-ink-dark-primary font-medium text-sm transition-colors duration-150 ease-craft"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
