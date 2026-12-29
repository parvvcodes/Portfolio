import { useState, useRef, useEffect } from 'react';
import Modal from 'react-modal';
import {
  GitHubIcon,
  PlayIcon,
  CloseIcon,
  ArrowUpRightIcon,
  CheckIcon,
} from './Icons.jsx';
import { sanitizeHref } from '../utils/url.js';
import { lockBodyScroll } from '../utils/scrollLock.js';

export const projects = [
  {
    title: 'RepoLens — AI-Powered GitHub Repository Intelligence Platform',
    shortDesc:
      'Full-stack AI web app that analyzes GitHub repositories for commit quality, bug hotspots, PR risk, and developer skillsets.',
    description:
      'An AI-powered GitHub repository intelligence platform that analyzes Git history for commit quality, bug hotspots, and pull request risk using the GitHub API and FastAPI. Features developer profiling and skillset analysis that transform repository history into plain-English, explainable insights through a Node.js/Express.js service layer, React + Tailwind CSS frontend, and MongoDB.',
    features: [
      'Analyzes GitHub repositories for commit quality, bug hotspots, and pull request risk via the GitHub API and FastAPI',
      'Developer profiling and skillset analysis transforming Git history into plain-English, explainable insights',
      'Node.js / Express.js service layer integrated with a React + Tailwind CSS frontend and MongoDB',
      'REST APIs for repository health analysis, background processing, and interactive visualizations',
    ],
    tech: ['Python', 'FastAPI', 'Node.js', 'Express.js', 'React', 'Tailwind CSS', 'MongoDB', 'GitHub API'],
    github: 'https://github.com/parvvcodes/RepoLens',
    video: './videos/repolens.mp4',
    image: './projects/repolens.jpg',
    imageAlt: 'RepoLens dashboard showing Git repository health and bug hotspot analytics',
  },
  {
    title: 'CSV-DataLens — CSV Data Analysis & Visualization Tool',
    shortDesc:
      'Streamlit application for uploading, previewing, cleaning, and analyzing CSV datasets with automated ReportLab PDF reports.',
    description:
      'An interactive CSV data analysis and visualization tool built with Streamlit for uploading, previewing, and analyzing CSV datasets with automated summary statistics, live search, data cleaning workflows to detect missing values and assess data completeness, and automated ReportLab PDF report generation.',
    features: [
      'Dataset upload, preview, live search, and automated summary statistics (rows, columns, missing values, duplicates)',
      'Data cleaning workflows to detect missing values, clean outliers, and assess data completeness across diverse datasets',
      'Interactive charts and exploratory visualizations built with Matplotlib and Plotly',
      'Automated PDF report generation using ReportLab combining visualizations and statistics into shareable reports',
    ],
    tech: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Streamlit', 'ReportLab'],
    github: 'https://github.com/parvvcodes/csv-datalens',
    video: './videos/csv-datalens.mp4',
    image: './projects/csvdatalens.jpg',
    imageAlt: 'CSV-DataLens Streamlit dashboard displaying dataset statistics and visualizations',
  },
  {
    title: 'PyTweet — A Twitter-Style Social Media Platform',
    shortDesc:
      'Full-stack responsive social media web application replicating core Twitter/X workflows with FastAPI REST APIs.',
    description:
      'A full-stack social media web application replicating core Twitter/X functionalities using HTML, CSS, JavaScript, Python, and FastAPI. Integrates RESTful APIs for user authentication, post management, and client-server data exchange with a mobile-responsive, pixel-accurate interface.',
    features: [
      'Responsive social media web application replicating core Twitter/X timelines and interactions',
      'RESTful APIs built with FastAPI for user authentication, post management, and client-server data exchange',
      'Mobile-responsive, pixel-accurate UI built with HTML, CSS, and JavaScript using reusable components',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'Python', 'FastAPI'],
    github: '',
    video: 'NONE',
    image: null,
    imageAlt: 'PyTweet full-stack social media web application preview',
  },
];

function ProjectPreviewFrame({ project, indexLabel }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={project.imageAlt}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover"
      />
    );
  }

  return (
    <div className="w-full h-full p-5 flex flex-col justify-between bg-gradient-to-br from-light-elevated via-light-surface to-light-bg dark:from-[#121916] dark:via-[#0D100F] dark:to-[#080A06]">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-mono uppercase tracking-[0.08em] text-accent dark:text-accent-dark">
          Project {indexLabel}
        </span>
        <span className="px-2 py-0.5 rounded bg-light-bg/70 dark:bg-black/30 border border-light-border dark:border-dark-border text-[11px] font-mono text-ink-muted dark:text-zinc-300">
          Full-Stack Web App
        </span>
      </div>
      <div className="space-y-2 my-auto py-3">
        <p className="text-lg font-medium tracking-[-0.015em] text-ink-primary dark:text-white">
          {project.title.split(' — ')[0]}
        </p>
        <p className="text-xs text-ink-secondary dark:text-zinc-300 line-clamp-2 leading-relaxed">
          {project.shortDesc}
        </p>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {project.tech.slice(0, 4).map((item) => (
          <span
            key={item}
            className="px-2 py-0.5 rounded bg-light-bg/60 dark:bg-black/30 border border-light-border dark:border-dark-border text-[11px] font-mono text-ink-secondary dark:text-zinc-200"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

const hasDemo = (video) => Boolean(video && video !== 'NONE');

function formatVideoTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

function PauseGlyph({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <rect x="6" y="5" width="4" height="14" rx="1" />
      <rect x="14" y="5" width="4" height="14" rx="1" />
    </svg>
  );
}

function PlayTriangleGlyph({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 5.5v13l10.5-6.5z" />
    </svg>
  );
}

function VolumeGlyph({ muted, className = 'w-4 h-4' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M11 5 6 9H3v6h3l5 4z" />
      {muted ? (
        <path d="m21 9-6 6m0-6 6 6" />
      ) : (
        <>
          <path d="M15.5 8.5a5 5 0 0 1 0 7" />
          <path d="M18.5 5.5a9 9 0 0 1 0 13" />
        </>
      )}
    </svg>
  );
}

function FullscreenGlyph({ isFullscreen, className = 'w-4 h-4' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {isFullscreen ? (
        <path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3" />
      ) : (
        <path d="M3 8V5a2 2 0 0 1 2-2h3m8 0h3a2 2 0 0 1 2 2v3m0 8v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3" />
      )}
    </svg>
  );
}

Modal.setAppElement('#root');

function ProjectCard({ project, index, onOpenModal }) {
  const indexLabel = String(index + 1).padStart(2, '0');
  const safeGithubUrl = sanitizeHref(project.github, { allowRelative: false });
  const safeVideoUrl = hasDemo(project.video) ? sanitizeHref(project.video, { allowRelative: true }) : null;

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
      className="group p-2 rounded-2xl bg-light-surface/65 dark:bg-black/20 backdrop-blur-[2px] border border-light-border dark:border-dark-border hover:border-light-border-strong dark:hover:border-dark-border-strong transition-colors duration-150 ease-craft grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-stretch focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:focus-visible:ring-accent-dark"
    >
      {/* Preview Frame */}
      <div className="lg:col-span-5 rounded-xl overflow-hidden bg-light-elevated dark:bg-dark-elevated border border-light-border dark:border-dark-border aspect-[16/10] lg:aspect-auto lg:min-h-[240px]">
        <ProjectPreviewFrame project={project} indexLabel={indexLabel} />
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

        {(safeGithubUrl || safeVideoUrl) && (
          <div className="pt-4 border-t border-light-border dark:border-dark-border flex flex-wrap items-center gap-4">
            {safeGithubUrl && (
              <a
                href={safeGithubUrl}
                onClick={(e) => e.stopPropagation()}
                target="_blank"
                rel="noopener noreferrer"
                className="group/code inline-flex items-center gap-2 text-sm font-medium text-ink-primary dark:text-ink-dark-primary transition-colors duration-200 py-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:focus-visible:ring-accent-dark"
              >
                <GitHubIcon className="w-4 h-4 shrink-0 transition-colors duration-200 ease-craft group-hover/code:text-[#181717] dark:group-hover/code:text-[#FFFFFF]" />
                <span>Code</span>
              </a>
            )}

            {safeVideoUrl && (
              <a
                href={safeVideoUrl}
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
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [isVideoMuted, setIsVideoMuted] = useState(false);
  const [isPlayerFullscreen, setIsPlayerFullscreen] = useState(false);
  const [isFallbackFullscreen, setIsFallbackFullscreen] = useState(false);
  const [videoCurrentTime, setVideoCurrentTime] = useState(0);
  const [videoDuration, setVideoDuration] = useState(0);
  const [videoError, setVideoError] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const scrollContainerRef = useRef(null);
  const dotsContainerRef = useRef(null);
  const rafIdRef = useRef(null);
  const playerContainerRef = useRef(null);
  const videoRef = useRef(null);

  const isModalOpen = Boolean(modalIsOpen && selectedProject);
  const isFullscreenActive = isPlayerFullscreen || isFallbackFullscreen;

  const resetVideoState = () => {
    setIsVideoPlaying(false);
    setIsVideoMuted(false);
    setIsPlayerFullscreen(false);
    setIsFallbackFullscreen(false);
    setVideoCurrentTime(0);
    setVideoDuration(0);
    setVideoError(false);
  };

  const openModal = (project) => {
    setSelectedProject(project);
    resetVideoState();
    setModalIsOpen(true);
  };

  const closeModal = () => {
    if (document.fullscreenElement || document.webkitFullscreenElement) {
      (document.exitFullscreen || document.webkitExitFullscreen)?.call(document)?.catch?.(() => {});
    }
    videoRef.current?.pause();
    setModalIsOpen(false);
    setSelectedProject(null);
    resetVideoState();
  };

  const toggleVideoPlay = () => {
    const videoEl = videoRef.current;
    if (!videoEl || videoError) return;
    if (videoEl.paused) {
      videoEl.play().catch(() => {});
    } else {
      videoEl.pause();
    }
  };

  const toggleVideoMute = (e) => {
    e.stopPropagation();
    const videoEl = videoRef.current;
    if (!videoEl) return;
    const nextMuted = !videoEl.muted;
    videoEl.muted = nextMuted;
    setIsVideoMuted(nextMuted);
  };

  const togglePlayerFullscreen = async (e) => {
    e.stopPropagation();
    const containerEl = playerContainerRef.current;
    const videoEl = videoRef.current;
    if (!containerEl) return;

    if (isFallbackFullscreen) {
      setIsFallbackFullscreen(false);
      return;
    }

    const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
    if (fsEl) {
      try {
        await (document.exitFullscreen || document.webkitExitFullscreen)?.call(document);
      } catch {
        // ignore exit error
      }
      return;
    }

    if (videoEl?.webkitDisplayingFullscreen) {
      videoEl.webkitExitFullscreen?.();
      return;
    }

    const canRequestContainerFs =
      document.fullscreenEnabled !== false &&
      document.webkitFullscreenEnabled !== false;
    const requestContainerFs =
      containerEl.requestFullscreen || containerEl.webkitRequestFullscreen;

    if (canRequestContainerFs && typeof requestContainerFs === 'function') {
      try {
        const res = requestContainerFs.call(containerEl);
        if (res && typeof res.then === 'function') {
          await res;
        }
        const activeFs =
          document.fullscreenElement || document.webkitFullscreenElement;
        if (activeFs === containerEl) {
          return;
        }
      } catch {
        // Fall through to iOS video fullscreen or CSS fullscreen fallback
      }
    }

    if (
      typeof videoEl?.webkitEnterFullscreen === 'function' &&
      videoEl.webkitSupportsFullscreen !== false &&
      videoEl.readyState >= 1
    ) {
      try {
        videoEl.webkitEnterFullscreen();
        return;
      } catch {
        // Fall through to CSS fullscreen fallback
      }
    }

    setIsFallbackFullscreen(true);
  };

  const handleVideoSeek = (e) => {
    e.stopPropagation();
    const videoEl = videoRef.current;
    if (!videoEl || !videoDuration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
    const nextTime = ratio * videoDuration;
    videoEl.currentTime = nextTime;
    setVideoCurrentTime(nextTime);
  };

  useEffect(() => {
    if (!isModalOpen) return;
    return lockBodyScroll();
  }, [isModalOpen]);

  useEffect(() => {
    const syncFullscreen = () => {
      const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
      const inFullscreen = fsEl === playerContainerRef.current;
      setIsPlayerFullscreen(inFullscreen);
      if (inFullscreen) {
        setIsFallbackFullscreen(false);
        playerContainerRef.current?.focus({ preventScroll: true });
      }
    };
    document.addEventListener('fullscreenchange', syncFullscreen);
    document.addEventListener('webkitfullscreenchange', syncFullscreen);
    return () => {
      document.removeEventListener('fullscreenchange', syncFullscreen);
      document.removeEventListener('webkitfullscreenchange', syncFullscreen);
    };
  }, []);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl || !isModalOpen) return undefined;

    const handleBeginFs = () => setIsPlayerFullscreen(true);
    const handleEndFs = () => setIsPlayerFullscreen(false);

    videoEl.addEventListener('webkitbeginfullscreen', handleBeginFs);
    videoEl.addEventListener('webkitendfullscreen', handleEndFs);
    return () => {
      videoEl.removeEventListener('webkitbeginfullscreen', handleBeginFs);
      videoEl.removeEventListener('webkitendfullscreen', handleEndFs);
    };
  }, [isModalOpen, selectedProject]);

  useEffect(() => {
    const handleOpenProject = (e) => {
      const idx = e?.detail?.index;
      if (typeof idx === 'number' && projects[idx]) {
        openModal(projects[idx]);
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
              onOpenModal={openModal}
            />
          ))}
        </div>

        {/* Mobile Swipe Carousel */}
        <div className="md:hidden relative">
          <div
            ref={scrollContainerRef}
            onScroll={handleCarouselScroll}
            className="relative flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth scrollbar-hide pb-2"
          >
            {projects.map((project, idx) => {
              const safeGithubUrl = sanitizeHref(project.github, { allowRelative: false });
              const safeVideoUrl = hasDemo(project.video)
                ? sanitizeHref(project.video, { allowRelative: true })
                : null;
              return (
              <div
                key={project.title}
                className="shrink-0 w-[86vw] max-w-[380px] snap-start"
                onClick={() => openModal(project)}
              >
                <div className="p-2 rounded-2xl bg-light-surface/65 dark:bg-black/20 backdrop-blur-[2px] border border-light-border dark:border-dark-border h-full flex flex-col">
                  <div className="rounded-xl overflow-hidden bg-light-elevated dark:bg-dark-elevated border border-light-border dark:border-dark-border aspect-[16/10]">
                    <ProjectPreviewFrame project={project} indexLabel={String(idx + 1).padStart(2, '0')} />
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
                      {safeGithubUrl && (
                        <a
                          href={safeGithubUrl}
                          onClick={(e) => e.stopPropagation()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/code min-h-[44px] inline-flex items-center gap-1.5 text-ink-primary dark:text-ink-dark-primary font-medium"
                        >
                          <GitHubIcon className="w-4 h-4 transition-colors duration-200 ease-craft group-hover/code:text-[#181717] dark:group-hover/code:text-[#FFFFFF]" />
                          <span>Code</span>
                        </a>
                      )}
                      {safeVideoUrl && (
                        <a
                          href={safeVideoUrl}
                          onClick={(e) => e.stopPropagation()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[44px] inline-flex items-center gap-1.5 text-ink-secondary dark:text-ink-dark-secondary hover:text-ink-primary dark:hover:text-ink-dark-primary font-medium"
                        >
                          <PlayIcon className="w-4 h-4" />
                          <span>Demo</span>
                        </a>
                      )}
                      {!safeGithubUrl && !safeVideoUrl && (
                        <span className="min-h-[44px] inline-flex items-center gap-1.5 text-ink-secondary dark:text-ink-dark-secondary font-medium">
                          <span>View details</span>
                          <ArrowUpRightIcon className="w-3.5 h-3.5" />
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
              );
            })}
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
        onRequestClose={() => {
          if (isFallbackFullscreen) {
            setIsFallbackFullscreen(false);
          } else {
            closeModal();
          }
        }}
        className={
          isFallbackFullscreen
            ? 'w-screen h-dvh m-0 p-0 bg-[#0D100F] outline-none overflow-hidden flex items-center justify-center'
            : 'w-full max-w-4xl mx-auto my-4 sm:my-8 p-4 sm:p-6 md:p-8 bg-light-surface dark:bg-dark-surface text-ink-primary dark:text-ink-dark-primary rounded-2xl border border-light-border dark:border-dark-border shadow-2xl outline-none max-h-[90dvh] overflow-y-auto overscroll-contain touch-pan-y'
        }
        overlayClassName={
          isFallbackFullscreen
            ? 'fixed inset-0 bg-[#0D100F] z-[2147483640] flex items-center justify-center p-0 overscroll-none'
            : 'fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-3 sm:p-4 overscroll-none'
        }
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
              <div
                ref={playerContainerRef}
                tabIndex={-1}
                className={`group/player overflow-hidden bg-[#0D100F] select-none outline-none ${
                  isFullscreenActive
                    ? 'fixed inset-0 z-[2147483640] w-screen h-dvh flex items-center justify-center'
                    : 'relative rounded-xl border border-light-border dark:border-dark-border aspect-video'
                }`}
              >
                <video
                  ref={videoRef}
                  src={selectedProject.video}
                  poster={selectedProject.image}
                  playsInline
                  preload="metadata"
                  onPlay={() => setIsVideoPlaying(true)}
                  onPause={() => setIsVideoPlaying(false)}
                  onEnded={() => setIsVideoPlaying(false)}
                  onTimeUpdate={() => setVideoCurrentTime(videoRef.current?.currentTime || 0)}
                  onLoadedMetadata={() => {
                    setVideoDuration(videoRef.current?.duration || 0);
                    setVideoError(false);
                  }}
                  onError={() => {
                    setVideoError(true);
                    setIsVideoPlaying(false);
                  }}
                  className="w-full h-full object-contain bg-[#0D100F]"
                />

                {videoError ? (
                  <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 p-6 text-center bg-[#0D100F]/90 text-zinc-200">
                    <p className="text-sm font-medium text-white">
                      Demo video file not found
                    </p>
                    <p className="text-xs font-mono text-[#72B595]">
                      Save the MP4 at public/{selectedProject.video.replace(/^\.\//, '')}
                    </p>
                  </div>
                ) : (
                  <>
                    {/* Full-area Play / Pause Overlay */}
                    <button
                      type="button"
                      onClick={toggleVideoPlay}
                      aria-label={
                        isVideoPlaying
                          ? `Pause ${selectedProject.title} demo video`
                          : `Play ${selectedProject.title} demo video`
                      }
                      className={`absolute inset-0 z-10 flex items-center justify-center transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#72B595] ${
                        isVideoPlaying ? 'bg-transparent' : 'bg-[#0D100F]/35'
                      }`}
                    >
                      {!isVideoPlaying && (
                        <span className="text-[#72B595] drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)] flex items-center justify-center transition-transform duration-150 group-hover/player:scale-110">
                          <PlayTriangleGlyph className="w-12 h-12" />
                        </span>
                      )}
                    </button>

                    {/* Custom Bottom Control Bar */}
                    <div
                      onClick={(e) => e.stopPropagation()}
                      className={`absolute inset-x-0 bottom-0 z-20 px-3 sm:px-4 py-2.5 bg-gradient-to-t from-[#0D100F]/95 via-[#0D100F]/80 to-transparent flex items-center gap-2.5 sm:gap-3 transition-opacity duration-200 ${
                        isVideoPlaying
                          ? 'opacity-100 md:opacity-0 md:group-hover/player:opacity-100 [@media(hover:none)]:opacity-100'
                          : 'opacity-100'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleVideoPlay();
                        }}
                        aria-label={isVideoPlaying ? 'Pause demo' : 'Play demo'}
                        className="w-10 h-10 sm:w-8 sm:h-8 rounded-lg bg-[#0D100F]/80 border border-[#72B595]/40 hover:border-[#72B595] text-[#72B595] flex items-center justify-center transition-colors touch-manipulation shrink-0"
                      >
                        {isVideoPlaying ? (
                          <PauseGlyph className="w-3.5 h-3.5" />
                        ) : (
                          <PlayTriangleGlyph className="w-3.5 h-3.5 translate-x-[1px]" />
                        )}
                      </button>

                      <div
                        role="slider"
                        tabIndex={0}
                        aria-label="Seek demo video"
                        aria-valuemin={0}
                        aria-valuemax={Math.round(videoDuration || 0)}
                        aria-valuenow={Math.round(videoCurrentTime)}
                        onClick={handleVideoSeek}
                        onKeyDown={(e) => {
                          const videoEl = videoRef.current;
                          if (!videoEl || !videoDuration) return;
                          if (e.key === 'ArrowRight') {
                            e.preventDefault();
                            videoEl.currentTime = Math.min(videoDuration, videoEl.currentTime + 5);
                          } else if (e.key === 'ArrowLeft') {
                            e.preventDefault();
                            videoEl.currentTime = Math.max(0, videoEl.currentTime - 5);
                          }
                        }}
                        className="relative flex-1 h-8 sm:h-6 flex items-center"
                      >
                        <div className="w-full h-1.5 rounded-full bg-white/15 overflow-hidden">
                          <div
                            className="h-full bg-[#72B595] rounded-full transition-[width] duration-75"
                            style={{
                              width: `${
                                videoDuration > 0
                                  ? Math.min(100, (videoCurrentTime / videoDuration) * 100)
                                  : 0
                              }%`,
                            }}
                          />
                        </div>
                      </div>

                      <span className="text-[11px] font-mono tabular-nums text-zinc-300 shrink-0">
                        {formatVideoTime(videoCurrentTime)} / {formatVideoTime(videoDuration)}
                      </span>

                      <button
                        type="button"
                        onClick={toggleVideoMute}
                        aria-label={isVideoMuted ? 'Unmute demo' : 'Mute demo'}
                        className="w-10 h-10 sm:w-8 sm:h-8 rounded-lg bg-[#0D100F]/80 border border-white/15 hover:border-[#72B595] text-zinc-200 hover:text-[#72B595] flex items-center justify-center transition-colors touch-manipulation shrink-0"
                      >
                        <VolumeGlyph muted={isVideoMuted} className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={togglePlayerFullscreen}
                        aria-label={isFullscreenActive ? 'Exit fullscreen' : 'Enter fullscreen'}
                        className="w-10 h-10 sm:w-8 sm:h-8 rounded-lg bg-[#0D100F]/80 border border-white/15 hover:border-[#72B595] text-zinc-200 hover:text-[#72B595] flex items-center justify-center transition-colors touch-manipulation shrink-0"
                      >
                        <FullscreenGlyph isFullscreen={isFullscreenActive} className="w-4 h-4" />
                      </button>
                    </div>
                  </>
                )}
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
              {(() => {
                const selectedGithubUrl = sanitizeHref(selectedProject.github, { allowRelative: false });
                return selectedGithubUrl ? (
                  <a
                    href={selectedGithubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-11 w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 rounded-lg bg-accent hover:bg-accent-hover dark:bg-ink-dark-primary dark:hover:bg-white text-light-surface dark:text-dark-bg font-medium text-sm transition-colors duration-150 ease-craft"
                  >
                    <GitHubIcon className="w-4 h-4" />
                    <span>View source code</span>
                  </a>
                ) : null;
              })()}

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
