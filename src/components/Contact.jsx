import { useState } from 'react';
import { MailIcon, PhoneIcon, MapPinIcon, ArrowUpRightIcon, CheckIcon } from './Icons.jsx';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:shahparv100@gmail.com?subject=${subject}&body=${body}`;
    setStatus('success');
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setStatus(''), 5000);
  };

  return (
    <section
      id="contact"
      className="w-full py-12 sm:py-16 lg:py-24 border-t-4 border-[#68B98E]"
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
          <div className="lg:col-span-5 rounded-xl bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border divide-y divide-light-border dark:divide-dark-border">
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
            className="lg:col-span-7 p-4 sm:p-6 rounded-2xl bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-5"
          >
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
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full h-11 rounded-lg px-3.5 text-base sm:text-sm text-ink-primary dark:text-ink-dark-primary placeholder:text-ink-muted dark:placeholder:text-ink-dark-muted bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border focus:border-accent dark:focus:border-accent-dark focus:outline-none transition-colors duration-150"
                  required
                />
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
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full h-11 rounded-lg px-3.5 text-base sm:text-sm text-ink-primary dark:text-ink-dark-primary placeholder:text-ink-muted dark:placeholder:text-ink-dark-muted bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border focus:border-accent dark:focus:border-accent-dark focus:outline-none transition-colors duration-150"
                  required
                />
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
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows="5"
                className="w-full h-32 rounded-lg p-3.5 text-base sm:text-sm text-ink-primary dark:text-ink-dark-primary placeholder:text-ink-muted dark:placeholder:text-ink-dark-muted bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border focus:border-accent dark:focus:border-accent-dark focus:outline-none transition-colors duration-150 resize-none"
                required
              />
            </div>

            {status === 'success' && (
              <div className="flex items-center gap-2.5 px-4 py-3 rounded-lg bg-light-elevated dark:bg-dark-elevated border border-light-border-strong dark:border-dark-border-strong text-sm text-ink-primary dark:text-ink-dark-primary">
                <CheckIcon className="w-4 h-4 shrink-0 text-accent dark:text-accent-dark" />
                <span>Email draft opened in your mail client</span>
              </div>
            )}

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
        </div>
      </div>
    </section>
  );
}
