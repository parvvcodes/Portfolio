import { useState } from 'react';
import { MailIcon, PhoneIcon, MapPinIcon, ArrowUpRightIcon, CheckIcon, CloseIcon } from './Icons.jsx';
import { trackEvent } from '../utils/analytics.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CONTACT_SCRIPT_URL =
  import.meta.env.VITE_CONTACT_SCRIPT_URL ||
  'https://script.google.com/macros/s/AKfycbxKj1fN__sLRWQeIDlJ0nOe3EepkC2hkTjvtCEXcP_zGn_Y6lncGds1N-eE7Bei2j8/exec';
const REQUEST_TIMEOUT_MS = 15000;

function validateContactForm({ name, email, message }) {
  const nextErrors = {};
  const trimmedName = name.trim();
  const trimmedEmail = email.trim();
  const trimmedMessage = message.trim();

  if (trimmedName.length < 2 || trimmedName.length > 120) {
    nextErrors.name = 'Please enter your name (2–120 characters).';
  }
  if (!EMAIL_PATTERN.test(trimmedEmail) || trimmedEmail.length > 254) {
    nextErrors.email = 'Please enter a valid email address.';
  }
  if (trimmedMessage.length < 10 || trimmedMessage.length > 5000) {
    nextErrors.message = 'Please enter a short message (10–5000 characters).';
  }

  return nextErrors;
}

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [submitError, setSubmitError] = useState('');

  const isSubmitting = status === 'submitting';

  const clearFieldError = (field) => {
    if (status === 'success' || status === 'error') {
      setStatus('idle');
      setSubmitError('');
    }
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    // Silently block automated submissions that fill the hidden honeypot
    if (honeypot.trim() !== '') {
      return;
    }

    const validationErrors = validateContactForm({ name, email, message });
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('idle');
      setSubmitError('');
      return;
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();

    setErrors({});
    setSubmitError('');
    setStatus('submitting');

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      // Send as text/plain to avoid CORS preflight failures on Google Apps Script Web Apps
      const response = await fetch(CONTACT_SCRIPT_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          message: cleanMessage,
          company_website: honeypot.trim(),
        }),
        signal: controller.signal,
      });

      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.ok) {
        throw new Error(
          result?.error || 'Could not send your message right now. Please try again.'
        );
      }

      trackEvent('contact_form_submit', { method: 'apps_script' });

      setName('');
      setEmail('');
      setMessage('');
      setHoneypot('');
      setStatus('success');
    } catch (err) {
      const errorMessage =
        err?.name === 'AbortError'
          ? 'Request timed out. Please try again or email shahparv100@gmail.com directly.'
          : err?.message || 'Something went wrong. Please try again or email shahparv100@gmail.com directly.';
      setSubmitError(errorMessage);
      setStatus('error');
    } finally {
      clearTimeout(timeoutId);
    }
  };

  return (
    <section
      id="contact"
      className="w-full py-12 sm:py-16 lg:py-24 border-t-4 border-[#68B98E] bg-transparent"
    >
      <div className="w-full max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="mb-8 sm:mb-10">
          <p className="text-xs font-mono text-ink-muted dark:text-ink-dark-muted mb-2 tabular-nums">
            05 / Contact
          </p>
          <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-ink-primary dark:text-ink-dark-primary">
            Get in touch
          </h2>
          <p className="text-sm sm:text-base text-ink-secondary dark:text-ink-dark-secondary mt-2 max-w-[36rem]">
            Seeking data analyst, data science, and data engineering internships
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Direct Channels */}
          <div className="lg:col-span-5 rounded-xl bg-light-surface/65 dark:bg-black/20 backdrop-blur-[2px] border border-light-border dark:border-dark-border divide-y divide-light-border dark:divide-dark-border">
            <div className="group p-4 sm:p-5 flex items-start gap-3">
              <MailIcon className="w-4 h-4 mt-2.5 sm:mt-0.5 shrink-0 text-ink-muted dark:text-ink-dark-muted transition-colors duration-200 ease-craft group-hover:text-[#EA4335]" />
              <div className="min-w-0">
                <p className="text-xs font-mono text-ink-muted dark:text-ink-dark-muted">Email</p>
                <a
                  href="mailto:shahparv100@gmail.com"
                  className="min-h-[44px] sm:min-h-0 sm:mt-1 inline-flex items-center gap-1 text-sm font-medium text-ink-primary dark:text-ink-dark-primary hover:text-[#EA4335] transition-colors duration-200 break-all"
                >
                  <span>shahparv100@gmail.com</span>
                  <ArrowUpRightIcon className="w-3.5 h-3.5 shrink-0" />
                </a>
              </div>
            </div>

            <a
              href="tel:+919426245623"
              className="group p-4 sm:p-5 flex items-start gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-600 dark:focus-visible:ring-emerald-500"
            >
              <PhoneIcon className="w-4 h-4 mt-2.5 sm:mt-0.5 shrink-0 text-ink-muted dark:text-ink-dark-muted transition-colors duration-200 ease-craft group-hover:text-emerald-600 dark:group-hover:text-emerald-500" />
              <div className="min-w-0">
                <p className="text-xs font-mono text-ink-muted dark:text-ink-dark-muted">Phone</p>
                <span className="min-h-[44px] sm:min-h-0 sm:mt-1 inline-flex items-center gap-1 text-sm font-mono tabular-nums text-ink-primary dark:text-ink-dark-primary">
                  <span>+91 94262 45623</span>
                  <ArrowUpRightIcon className="w-3.5 h-3.5 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 ease-craft" />
                </span>
              </div>
            </a>

            <div className="p-4 sm:p-5 flex items-start gap-3">
              <MapPinIcon className="w-4 h-4 mt-0.5 shrink-0 text-ink-muted dark:text-ink-dark-muted" />
              <div>
                <p className="text-xs font-mono text-ink-muted dark:text-ink-dark-muted">Location</p>
                <p className="mt-1 text-sm text-ink-primary dark:text-ink-dark-primary">
                  Ahmedabad, Gujarat
                </p>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 p-4 sm:p-6 rounded-2xl bg-light-surface/65 dark:bg-black/20 backdrop-blur-[2px] border border-light-border dark:border-dark-border space-y-5"
          >
            {/* Hidden honeypot field to silently trap automated bots */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="contact-company-website">Website</label>
              <input
                id="contact-company-website"
                type="text"
                name="company_website"
                tabIndex={-1}
                autoComplete="off"
                data-lpignore="true"
                data-1p-ignore="true"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-ink-primary dark:text-ink-dark-primary mb-2"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="Rahul Sharma"
                  value={name}
                  disabled={isSubmitting}
                  onChange={(e) => {
                    setName(e.target.value);
                    clearFieldError('name');
                  }}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className="w-full h-11 rounded-lg px-3.5 text-base sm:text-sm text-ink-primary dark:text-ink-dark-primary placeholder:text-ink-muted dark:placeholder:text-zinc-400 bg-light-bg/60 dark:bg-black/25 border border-light-border dark:border-dark-border focus:border-accent dark:focus:border-accent-dark focus:outline-none transition-colors duration-150 disabled:opacity-60 disabled:cursor-not-allowed"
                  required
                />
                {errors.name && (
                  <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-ink-primary dark:text-ink-dark-primary mb-2"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="rahul.sharma@example.com"
                  value={email}
                  disabled={isSubmitting}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    clearFieldError('email');
                  }}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  className="w-full h-11 rounded-lg px-3.5 text-base sm:text-sm text-ink-primary dark:text-ink-dark-primary placeholder:text-ink-muted dark:placeholder:text-zinc-400 bg-light-bg/60 dark:bg-black/25 border border-light-border dark:border-dark-border focus:border-accent dark:focus:border-accent-dark focus:outline-none transition-colors duration-150 disabled:opacity-60 disabled:cursor-not-allowed"
                  required
                />
                {errors.email && (
                  <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-sm font-medium text-ink-primary dark:text-ink-dark-primary mb-2"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Write a message"
                value={message}
                disabled={isSubmitting}
                onChange={(e) => {
                  setMessage(e.target.value);
                  clearFieldError('message');
                }}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                rows="5"
                className="w-full h-32 rounded-lg p-3.5 text-base sm:text-sm text-ink-primary dark:text-ink-dark-primary placeholder:text-ink-muted dark:placeholder:text-zinc-400 bg-light-bg/60 dark:bg-black/25 border border-light-border dark:border-dark-border focus:border-accent dark:focus:border-accent-dark focus:outline-none transition-colors duration-150 resize-none disabled:opacity-60 disabled:cursor-not-allowed"
                required
              />
              {errors.message && (
                <p id="contact-message-error" role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                  {errors.message}
                </p>
              )}
            </div>

            {status === 'success' && (
              <div
                role="status"
                aria-live="polite"
                className="w-full flex items-center justify-between gap-2.5 sm:gap-4 rounded-xl border border-[#72B595]/30 bg-[#0D100F] px-3 sm:px-4 py-2.5 sm:py-3.5 text-left"
              >
                <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0 flex-1">
                  <span className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full bg-[#72B595]/15 text-[#72B595]">
                    <CheckIcon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] sm:text-sm font-medium text-white leading-snug">
                      Email sent successfully!
                    </p>
                    <p className="text-[11px] sm:text-xs text-zinc-400 leading-snug">
                      Thank you for reaching out. I will get back to you shortly.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  aria-label="Dismiss notification"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-zinc-400 hover:bg-white/5 hover:text-white transition-colors touch-manipulation"
                >
                  <CloseIcon className="h-4 w-4" />
                </button>
              </div>
            )}

            {status === 'error' && (
              <div
                role="alert"
                aria-live="assertive"
                className="w-full flex items-center justify-between gap-2.5 sm:gap-4 rounded-xl border border-red-500/35 bg-[#160E0F] px-3 sm:px-4 py-2.5 sm:py-3.5 text-left"
              >
                <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0 flex-1">
                  <span className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full bg-red-500/15 text-red-400">
                    <CloseIcon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] sm:text-sm font-medium text-white leading-snug">
                      Unable to send message
                    </p>
                    <p className="text-[11px] sm:text-xs text-zinc-400 leading-snug">
                      {submitError}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setStatus('idle');
                    setSubmitError('');
                  }}
                  aria-label="Dismiss error notification"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-zinc-400 hover:bg-white/5 hover:text-white transition-colors touch-manipulation"
                >
                  <CloseIcon className="h-4 w-4" />
                </button>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              aria-busy={isSubmitting}
              className={`w-full sm:w-auto h-11 px-6 rounded-lg font-medium text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap touch-manipulation shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-colors duration-150 ease-craft active:scale-[0.98] disabled:opacity-75 disabled:cursor-not-allowed disabled:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:focus-visible:ring-accent-dark ${
                status === 'success'
                  ? 'bg-[#72B595] hover:bg-[#62a786] text-[#0D100F]'
                  : 'bg-accent hover:bg-accent-hover dark:bg-ink-dark-primary dark:hover:bg-white text-light-surface dark:text-dark-bg'
              }`}
            >
              {isSubmitting ? (
                <>
                  <svg
                    className="w-4 h-4 shrink-0 animate-spin"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="3"
                    />
                    <path
                      className="opacity-85"
                      fill="currentColor"
                      d="M4 12a8 8 0 0 1 8-8v3a5 5 0 0 0-5 5H4z"
                    />
                  </svg>
                  <span>Sending...</span>
                </>
              ) : status === 'success' ? (
                <>
                  <CheckIcon className="w-4 h-4 shrink-0" />
                  <span>Message sent</span>
                </>
              ) : (
                'Send message'
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
