import { useState, useEffect, useRef } from 'react';
import { MailIcon, PhoneIcon, MapPinIcon, ArrowUpRightIcon, CheckIcon, CloseIcon } from './Icons.jsx';
import { trackEvent } from '../utils/analytics.js';
import { isValidAppsScriptUrl } from '../utils/url.js';
import {
  CONTACT_LIMITS,
  validateContactForm,
  sanitizeServerError,
} from '../utils/validation.js';

const CONTACT_SCRIPT_URL =
  import.meta.env.VITE_CONTACT_SCRIPT_URL ||
  'https://script.google.com/macros/s/AKfycbxKj1fN__sLRWQeIDlJ0nOe3EepkC2hkTjvtCEXcP_zGn_Y6lncGds1N-eE7Bei2j8/exec';
const TURNSTILE_SITE_KEY = (import.meta.env.VITE_TURNSTILE_SITE_KEY || '').trim();
const REQUEST_TIMEOUT_MS = 15000;
// UX-only accidental double-submit guard; authoritative rate limiting is enforced server-side in Code.gs
const SUBMIT_COOLDOWN_MS = 30000;
const COOLDOWN_STORAGE_KEY = 'contact_last_submit_at';
const GENERIC_SUBMIT_ERROR =
  'Could not send your message right now. Please try again or email shahparv100@gmail.com directly.';

function getRemainingCooldownSeconds() {
  try {
    const raw = sessionStorage.getItem(COOLDOWN_STORAGE_KEY);
    if (!raw) return 0;
    const elapsed = Date.now() - Number(raw);
    if (!Number.isFinite(elapsed) || elapsed < 0 || elapsed >= SUBMIT_COOLDOWN_MS) {
      return 0;
    }
    return Math.ceil((SUBMIT_COOLDOWN_MS - elapsed) / 1000);
  } catch {
    return 0;
  }
}

function recordSuccessfulSubmit() {
  try {
    sessionStorage.setItem(COOLDOWN_STORAGE_KEY, String(Date.now()));
  } catch {}
}

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [turnstileToken, setTurnstileToken] = useState('');
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [submitError, setSubmitError] = useState('');

  const turnstileContainerRef = useRef(null);
  const turnstileWidgetIdRef = useRef(null);

  const isSubmitting = status === 'submitting';

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY) return undefined;

    let cancelled = false;

    const renderWidget = () => {
      if (
        cancelled ||
        !window.turnstile ||
        !turnstileContainerRef.current ||
        turnstileWidgetIdRef.current !== null
      ) {
        return;
      }

      turnstileWidgetIdRef.current = window.turnstile.render(turnstileContainerRef.current, {
        sitekey: TURNSTILE_SITE_KEY,
        theme: 'auto',
        callback: (token) => {
          setTurnstileToken(typeof token === 'string' ? token : '');
          setErrors((prev) => {
            if (!prev.turnstile) return prev;
            const next = { ...prev };
            delete next.turnstile;
            return next;
          });
        },
        'expired-callback': () => {
          setTurnstileToken('');
          if (turnstileWidgetIdRef.current !== null && window.turnstile?.reset) {
            try {
              window.turnstile.reset(turnstileWidgetIdRef.current);
            } catch {}
          }
          setErrors((prev) => ({
            ...prev,
            turnstile: 'Verification expired. Please complete the check again.',
          }));
        },
        'timeout-callback': () => {
          setTurnstileToken('');
          if (turnstileWidgetIdRef.current !== null && window.turnstile?.reset) {
            try {
              window.turnstile.reset(turnstileWidgetIdRef.current);
            } catch {}
          }
          setErrors((prev) => ({
            ...prev,
            turnstile: 'Verification timed out. Please try again.',
          }));
        },
        'error-callback': () => {
          setTurnstileToken('');
          setErrors((prev) => ({
            ...prev,
            turnstile: 'Verification could not be completed. Please retry.',
          }));
        },
      });
    };

    const handleScriptError = () => {
      if (cancelled) return;
      setTurnstileToken('');
      setErrors((prev) => ({
        ...prev,
        turnstile: 'Verification widget failed to load. Please disable blockers or email directly.',
      }));
    };

    if (window.turnstile) {
      renderWidget();
    } else {
      const existingScript = document.querySelector(
        'script[src^="https://challenges.cloudflare.com/turnstile/v0/api.js"]'
      );
      if (existingScript) {
        existingScript.addEventListener('load', renderWidget, { once: true });
        existingScript.addEventListener('error', handleScriptError, { once: true });
      } else {
        const script = document.createElement('script');
        script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
        script.async = true;
        script.defer = true;
        script.addEventListener('load', renderWidget, { once: true });
        script.addEventListener('error', handleScriptError, { once: true });
        document.head.appendChild(script);
      }
    }

    return () => {
      cancelled = true;
      if (turnstileWidgetIdRef.current !== null && window.turnstile?.remove) {
        try {
          window.turnstile.remove(turnstileWidgetIdRef.current);
        } catch {}
        turnstileWidgetIdRef.current = null;
      }
    };
  }, []);

  const resetTurnstile = () => {
    setTurnstileToken('');
    if (turnstileWidgetIdRef.current !== null && window.turnstile?.reset) {
      try {
        window.turnstile.reset(turnstileWidgetIdRef.current);
      } catch {}
    }
  };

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

    const cooldownSeconds = getRemainingCooldownSeconds();
    if (cooldownSeconds > 0) {
      setSubmitError(`Please wait ${cooldownSeconds}s before sending another message.`);
      setStatus('error');
      return;
    }

    const { errors: validationErrors, sanitized } = validateContactForm({ name, email, message });
    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      validationErrors.turnstile = 'Please complete the verification check before sending.';
    }
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('idle');
      setSubmitError('');
      return;
    }

    if (!isValidAppsScriptUrl(CONTACT_SCRIPT_URL)) {
      setSubmitError('Contact service is temporarily unavailable. Please email shahparv100@gmail.com directly.');
      setStatus('error');
      return;
    }

    const { name: cleanName, email: cleanEmail, message: cleanMessage } = sanitized;

    setErrors({});
    setSubmitError('');
    setStatus('submitting');

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    let safeServerError = '';
    try {
      const payload = {
        name: cleanName,
        email: cleanEmail,
        message: cleanMessage,
        company_website: honeypot.trim(),
      };
      if (TURNSTILE_SITE_KEY && turnstileToken) {
        payload.turnstileToken = turnstileToken;
      }

      // Send as text/plain to avoid CORS preflight failures on Google Apps Script Web Apps
      const response = await fetch(CONTACT_SCRIPT_URL, {
        method: 'POST',
        credentials: 'omit',
        referrerPolicy: 'strict-origin-when-cross-origin',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.ok) {
        safeServerError = sanitizeServerError(result?.error, GENERIC_SUBMIT_ERROR);
        throw new Error('SUBMIT_REJECTED');
      }

      recordSuccessfulSubmit();
      trackEvent('contact_form_submit', { method: 'apps_script' });

      setName('');
      setEmail('');
      setMessage('');
      setHoneypot('');
      resetTurnstile();
      setStatus('success');
    } catch (err) {
      if (TURNSTILE_SITE_KEY) {
        resetTurnstile();
      }
      const errorMessage =
        err?.name === 'AbortError'
          ? 'Request timed out. Please try again or email shahparv100@gmail.com directly.'
          : err?.message === 'SUBMIT_REJECTED' && safeServerError
            ? safeServerError
            : GENERIC_SUBMIT_ERROR;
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
            Seeking data science, machine learning, and full-stack software development internships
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
                  maxLength={CONTACT_LIMITS.MAX_NAME}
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
                  maxLength={CONTACT_LIMITS.MAX_EMAIL}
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
                maxLength={CONTACT_LIMITS.MAX_MESSAGE}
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

            {TURNSTILE_SITE_KEY && (
              <div>
                <div ref={turnstileContainerRef} />
                {errors.turnstile && (
                  <p role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                    {errors.turnstile}
                  </p>
                )}
              </div>
            )}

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
