import { useState } from 'react';
import { MailIcon, PhoneIcon, MapPinIcon, ArrowUpRightIcon, CheckIcon } from './Icons.jsx';
import { trackEvent } from '../utils/analytics.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateContactForm({ name, email, message }) {
  const nextErrors = {};
  const trimmedName = name.trim();
  const trimmedEmail = email.trim();
  const trimmedMessage = message.trim();

  if (trimmedName.length < 2) {
    nextErrors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!EMAIL_PATTERN.test(trimmedEmail)) {
    nextErrors.email = 'Please enter a valid email address.';
  }
  if (trimmedMessage.length < 10) {
    nextErrors.message = 'Please enter a short message (at least 10 characters).';
  }

  return nextErrors;
}

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState({});
  const [submittedInfo, setSubmittedInfo] = useState(null);
  const [status, setStatus] = useState('');

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Silently block automated submissions that fill the hidden honeypot
    if (honeypot.trim() !== '') {
      return;
    }

    const validationErrors = validateContactForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const cleanName = formData.name.trim();
    const cleanEmail = formData.email.trim();
    const cleanMessage = formData.message.trim();

    const subject = encodeURIComponent(`Portfolio Inquiry from ${cleanName}`);
    const body = encodeURIComponent(
      `Name: ${cleanName}\nEmail: ${cleanEmail}\n\nMessage:\n${cleanMessage}`
    );

    window.location.href = `mailto:shahparv100@gmail.com?subject=${subject}&body=${body}`;
    trackEvent('contact_form_submit', { method: 'mailto' });

    setSubmittedInfo({ name: cleanName, email: cleanEmail });
    setStatus('success');
    setErrors({});
    setFormData({ name: '', email: '', message: '' });
  };

  const handleReset = () => {
    setStatus('');
    setSubmittedInfo(null);
    setErrors({});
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

          {/* Right: Contact Form / Thank-You Confirmation */}
          {status === 'success' ? (
            <div
              role="status"
              aria-live="polite"
              className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-light-surface/65 dark:bg-black/20 backdrop-blur-[2px] border border-light-border dark:border-zinc-800 space-y-5"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono bg-accent/10 text-accent border border-accent/25 dark:bg-[#C8FF00]/10 dark:text-[#C8FF00] dark:border-[#C8FF00]/30">
                <CheckIcon className="w-3.5 h-3.5 shrink-0" />
                <span>DRAFT PREPARED</span>
              </div>

              <div className="space-y-2">
                <h3 className="text-xl sm:text-2xl font-medium tracking-[-0.02em] text-ink-primary dark:text-white">
                  Thank you{submittedInfo?.name ? `, ${submittedInfo.name}` : ''} — your message is ready to send
                </h3>
                <p className="text-sm sm:text-base text-ink-secondary dark:text-zinc-400 leading-relaxed">
                  Your default email app should now open with a pre-filled draft to{' '}
                  <strong className="font-medium text-ink-primary dark:text-white">shahparv100@gmail.com</strong>.
                  Hit Send in your mail client to deliver it—I typically reply within 24–48 hours.
                </p>
              </div>

              {submittedInfo && (
                <div className="p-3.5 rounded-xl bg-light-bg/60 dark:bg-black/25 border border-light-border dark:border-zinc-800/80 text-xs font-mono text-ink-secondary dark:text-zinc-300 space-y-1">
                  <p>
                    <span className="text-ink-muted dark:text-zinc-500">From:</span> {submittedInfo.name} ({submittedInfo.email})
                  </p>
                  <p>
                    <span className="text-ink-muted dark:text-zinc-500">To:</span> shahparv100@gmail.com
                  </p>
                </div>
              )}

              <div className="pt-1 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleReset}
                  className="h-10 px-5 rounded-lg bg-accent hover:bg-accent-hover dark:bg-[#C8FF00] dark:hover:bg-[#d8ff4d] text-light-surface dark:text-[#080A06] font-semibold text-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:focus-visible:ring-[#C8FF00]"
                >
                  Send another message
                </button>
                <a
                  href="mailto:shahparv100@gmail.com"
                  className="h-10 px-4 rounded-lg border border-light-border-strong dark:border-zinc-800 bg-light-bg/60 dark:bg-black/25 hover:bg-light-elevated dark:hover:bg-black/40 text-ink-primary dark:text-zinc-200 text-sm font-medium inline-flex items-center gap-1.5 transition-colors duration-150"
                >
                  <span>Open mail app again</span>
                  <ArrowUpRightIcon className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ) : (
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
                    value={formData.name}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className="w-full h-11 rounded-lg px-3.5 text-base sm:text-sm text-ink-primary dark:text-ink-dark-primary placeholder:text-ink-muted dark:placeholder:text-zinc-400 bg-light-bg/60 dark:bg-black/25 border border-light-border dark:border-dark-border focus:border-accent dark:focus:border-accent-dark focus:outline-none transition-colors duration-150"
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
                    value={formData.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className="w-full h-11 rounded-lg px-3.5 text-base sm:text-sm text-ink-primary dark:text-ink-dark-primary placeholder:text-ink-muted dark:placeholder:text-zinc-400 bg-light-bg/60 dark:bg-black/25 border border-light-border dark:border-dark-border focus:border-accent dark:focus:border-accent-dark focus:outline-none transition-colors duration-150"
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
                  value={formData.message}
                  onChange={(e) => handleFieldChange('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  rows="5"
                  className="w-full h-32 rounded-lg p-3.5 text-base sm:text-sm text-ink-primary dark:text-ink-dark-primary placeholder:text-ink-muted dark:placeholder:text-zinc-400 bg-light-bg/60 dark:bg-black/25 border border-light-border dark:border-dark-border focus:border-accent dark:focus:border-accent-dark focus:outline-none transition-colors duration-150 resize-none"
                  required
                />
                {errors.message && (
                  <p id="contact-message-error" role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {status === 'error' && (
                <div className="px-4 py-3 rounded-lg bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 text-sm text-red-700 dark:text-red-400">
                  Unable to open mail client
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full sm:w-auto h-11 px-6 rounded-lg bg-accent hover:bg-accent-hover dark:bg-ink-dark-primary dark:hover:bg-white text-light-surface dark:text-dark-bg font-medium text-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-colors duration-150 ease-craft active:scale-[0.98] disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:focus-visible:ring-accent-dark"
              >
                {status === 'sending' ? 'Sending' : 'Send message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
