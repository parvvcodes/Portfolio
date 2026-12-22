export default function Footer() {
  return (
    <footer className="w-full py-8 border-t-4 border-[#68B98E] bg-transparent">
      <div className="w-full max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-ink-muted dark:text-ink-dark-muted">
        <p className="tabular-nums text-center sm:text-left">
          © 2026 · Developed by{' '}
          <span className="text-accent dark:text-accent-dark font-medium">Parv Shah</span>
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-5">
          <a
            href="https://github.com/parvvcodes"
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] sm:min-h-0 px-2 sm:px-0 inline-flex items-center hover:text-[#181717] dark:hover:text-[#FFFFFF] transition-colors duration-200"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/parv-shah-778872305/"
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] sm:min-h-0 px-2 sm:px-0 inline-flex items-center hover:text-[#0A66C2] transition-colors duration-200"
          >
            LinkedIn
          </a>
          <a
            href="https://x.com/parv_shah25853?s=11"
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] sm:min-h-0 px-2 sm:px-0 inline-flex items-center hover:text-[#000000] dark:hover:text-[#FFFFFF] transition-colors duration-200"
          >
            Twitter
          </a>
          <a
            href="mailto:shahparv100@gmail.com"
            className="min-h-[44px] sm:min-h-0 px-2 sm:px-0 inline-flex items-center hover:text-[#EA4335] transition-colors duration-200"
          >
            Email
          </a>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent('portfolio:open-privacy'))}
            className="min-h-[44px] sm:min-h-0 px-2 sm:px-0 inline-flex items-center hover:text-ink-primary dark:hover:text-ink-dark-primary transition-colors duration-200"
          >
            Privacy
          </button>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent('portfolio:open-cookie-preferences'))}
            className="min-h-[44px] sm:min-h-0 px-2 sm:px-0 inline-flex items-center hover:text-ink-primary dark:hover:text-ink-dark-primary transition-colors duration-200"
          >
            Cookies
          </button>
          <a
            href="#hero"
            className="min-h-[44px] sm:min-h-0 px-2 sm:px-0 inline-flex items-center hover:text-ink-primary dark:hover:text-ink-dark-primary transition-colors duration-200"
          >
            Top
          </a>
        </div>
      </div>
    </footer>
  );
}
