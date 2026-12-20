import { useEffect } from 'react';
import { CloseIcon } from './Icons.jsx';

export default function PrivacyModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;

    const scrollY = window.scrollY || window.pageYOffset || 0;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevHtmlScrollBehavior = document.documentElement.style.scrollBehavior;
    const prevBodyOverflow = document.body.style.overflow;
    const prevBodyPosition = document.body.style.position;
    const prevBodyTop = document.body.style.top;
    const prevBodyLeft = document.body.style.left;
    const prevBodyRight = document.body.style.right;
    const prevBodyWidth = document.body.style.width;

    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = '0';
    document.body.style.right = '0';
    document.body.style.width = '100%';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      document.body.style.position = prevBodyPosition;
      document.body.style.top = prevBodyTop;
      document.body.style.left = prevBodyLeft;
      document.body.style.right = prevBodyRight;
      document.body.style.width = prevBodyWidth;

      document.documentElement.style.scrollBehavior = 'auto';
      window.scrollTo(0, scrollY);
      document.documentElement.style.scrollBehavior = prevHtmlScrollBehavior;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-policy-title"
      onClick={onClose}
      className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overscroll-contain"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[88dvh] overflow-y-auto overscroll-contain rounded-2xl bg-light-surface dark:bg-[#080A06] border border-light-border dark:border-zinc-800 shadow-2xl p-5 sm:p-7 text-ink-primary dark:text-[#ECEEEB]"
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-light-border dark:border-zinc-800">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-amber-500/10 border border-amber-500/30 text-amber-700 dark:text-[#C8FF00] dark:border-[#C8FF00]/30 dark:bg-[#C8FF00]/10">
              Template — Review before publishing
            </span>
            <h2
              id="privacy-policy-title"
              className="text-xl sm:text-2xl font-medium tracking-[-0.02em] text-ink-primary dark:text-white"
            >
              Privacy Policy
            </h2>
            <p className="text-xs font-mono text-ink-muted dark:text-zinc-500">
              Last updated: December 21, 2026
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close privacy policy"
            className="w-10 h-10 rounded-lg border border-light-border dark:border-zinc-800 flex items-center justify-center text-ink-secondary dark:text-zinc-400 hover:bg-light-elevated dark:hover:bg-zinc-900 hover:text-ink-primary dark:hover:text-white transition-colors shrink-0"
          >
            <CloseIcon className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-5 space-y-5 text-sm leading-relaxed text-ink-secondary dark:text-zinc-400">
          <section className="space-y-1.5">
            <h3 className="text-sm font-semibold text-ink-primary dark:text-white">
              1. Overview
            </h3>
            <p>
              This portfolio website (<strong>https://parvvcodes.github.io/Portfolio/</strong>) is a static site operated by Parv Shah. It is designed to minimize data collection and does not run user accounts, advertising trackers, or a custom backend database.
            </p>
          </section>

          <section className="space-y-1.5">
            <h3 className="text-sm font-semibold text-ink-primary dark:text-white">
              2. Contact Form
            </h3>
            <p>
              The contact form validates your name, email address, and message locally in your browser and opens a <code className="font-mono text-xs px-1 py-0.5 rounded bg-light-elevated dark:bg-zinc-900">mailto:</code> draft addressed to <strong>shahparv100@gmail.com</strong> using your own email client. Your form input is not stored on this website or transmitted to any third-party form processor.
            </p>
          </section>

          <section className="space-y-1.5">
            <h3 className="text-sm font-semibold text-ink-primary dark:text-white">
              3. Local Browser Storage
            </h3>
            <p>
              The site stores only functional preferences in your browser&apos;s <code className="font-mono text-xs px-1 py-0.5 rounded bg-light-elevated dark:bg-zinc-900">localStorage</code>:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li><code className="font-mono text-xs">theme</code> — remembers your light or dark appearance preference.</li>
              <li><code className="font-mono text-xs">cookie_consent</code> — remembers whether you accepted or declined analytics cookies.</li>
            </ul>
          </section>

          <section className="space-y-1.5">
            <h3 className="text-sm font-semibold text-ink-primary dark:text-white">
              4. Google Analytics 4 (When Enabled)
            </h3>
            <p>
              If configured with an active Measurement ID, Google Analytics 4 (GA4) collects aggregated visit metrics (page views, device/browser type, approximate region, and contact form submission events). For visitors in the EU, UK, and Switzerland, GA4 scripts and cookies do not load unless you explicitly click <strong>Accept</strong> on the consent banner. You can change your preference anytime using{' '}
              <button
                type="button"
                onClick={() => {
                  onClose();
                  window.dispatchEvent(new CustomEvent('portfolio:open-cookie-preferences'));
                }}
                className="underline underline-offset-2 text-ink-primary dark:text-[#C8FF00] hover:opacity-80"
              >
                Cookie settings
              </button>
              .
            </p>
          </section>

          <section className="space-y-1.5">
            <h3 className="text-sm font-semibold text-ink-primary dark:text-white">
              5. Third-Party Services &amp; Hosting
            </h3>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>GitHub Pages:</strong> Hosts the static files and may process standard HTTP request logs (IP address, browser headers) for security and reliability.</li>
              <li><strong>Google Fonts:</strong> Serves the <em>Instrument Sans</em> and <em>JetBrains Mono</em> typefaces.</li>
              <li><strong>jsDelivr CDN:</strong> Serves Devicon technology logos displayed in the Skills section.</li>
              <li><strong>Google Drive:</strong> Embedded project walkthrough videos inside Project modals load only when you open a project modal with a demo.</li>
            </ul>
          </section>

          <section className="space-y-1.5">
            <h3 className="text-sm font-semibold text-ink-primary dark:text-white">
              6. Contact
            </h3>
            <p>
              For any privacy questions or requests regarding emails sent through this portfolio, contact{' '}
              <a
                href="mailto:shahparv100@gmail.com"
                className="underline underline-offset-2 text-ink-primary dark:text-white hover:text-accent dark:hover:text-[#C8FF00]"
              >
                shahparv100@gmail.com
              </a>
              .
            </p>
          </section>
        </div>

        <div className="mt-6 pt-4 border-t border-light-border dark:border-zinc-800 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="h-10 px-5 rounded-lg bg-accent hover:bg-accent-hover dark:bg-[#C8FF00] dark:hover:bg-[#d8ff4d] text-white dark:text-[#080A06] text-sm font-semibold transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
