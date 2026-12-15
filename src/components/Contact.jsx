import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { useSpring, animated } from '@react-spring/web';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true });

  const fadeIn = useSpring({
    opacity: inView ? 1 : 0,
    transform: inView ? 'translateY(0px)' : 'translateY(40px)',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: '119d633a-2a47-4c11-a791-919198e8ddc8',
          ...formData
        })
      });

      const result = await response.json();
      if (result.success) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setStatus(''), 5000);
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <section id="contact" ref={ref} className="min-h-screen flex items-center py-16 sm:py-20 lg:py-24">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-10 lg:px-14 xl:px-20">
        <animated.div style={fadeIn} className="max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-8 text-center text-gray-900 dark:text-white">
            Get In <span className="text-gray-600 dark:text-gray-400">Touch</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-400 text-center mb-8 sm:mb-12 max-w-2xl mx-auto">
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi!
          </p>

          <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6 bg-white dark:bg-dark-surface p-4 sm:p-6 md:p-8 rounded-2xl border border-gray-200 dark:border-dark-border">
            <div>
              <label htmlFor="contact-name" className="block text-sm sm:text-base text-gray-700 dark:text-gray-300 font-medium mb-2">Name</label>
              <input
                id="contact-name"
                type="text"
                name="name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full min-h-[44px] px-4 py-3 text-base text-gray-900 dark:text-white bg-gray-50 dark:bg-dark-elevated border border-gray-200 dark:border-dark-border rounded-xl focus:border-gray-900 dark:focus:border-white focus:outline-none selection:bg-neutral-900 selection:text-white dark:selection:bg-white dark:selection:text-neutral-950 transition-colors"
                required
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-sm sm:text-base text-gray-700 dark:text-gray-300 font-medium mb-2">Email</label>
              <input
                id="contact-email"
                type="email"
                name="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full min-h-[44px] px-4 py-3 text-base text-gray-900 dark:text-white bg-gray-50 dark:bg-dark-elevated border border-gray-200 dark:border-dark-border rounded-xl focus:border-gray-900 dark:focus:border-white focus:outline-none selection:bg-neutral-900 selection:text-white dark:selection:bg-white dark:selection:text-neutral-950 transition-colors"
                required
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-sm sm:text-base text-gray-700 dark:text-gray-300 font-medium mb-2">Message</label>
              <textarea
                id="contact-message"
                name="message"
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                rows="5"
                className="w-full px-4 py-3 text-base text-gray-900 dark:text-white bg-gray-50 dark:bg-dark-elevated border border-gray-200 dark:border-dark-border rounded-xl focus:border-gray-900 dark:focus:border-white focus:outline-none selection:bg-neutral-900 selection:text-white dark:selection:bg-white dark:selection:text-neutral-950 transition-colors resize-none"
                required
              />
            </div>

            {status === 'success' && (
              <div className="bg-gray-100 dark:bg-dark-elevated border border-gray-900 dark:border-white rounded-xl p-4 text-sm sm:text-base text-gray-900 dark:text-white text-center">
                Message sent successfully!
              </div>
            )}

            {status === 'error' && (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-500 rounded-xl p-4 text-sm sm:text-base text-red-600 dark:text-red-400 text-center">
                Failed to send message.
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full min-h-[48px] px-6 sm:px-8 py-3.5 sm:py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-xl font-semibold text-base hover:bg-gray-800 dark:hover:bg-gray-100 transition-all disabled:opacity-50"
            >
              {status === 'sending' ? 'Sending...' : 'Send Message'}
            </button>
          </form>

          <div className="mt-6 sm:mt-8 text-center">
            <a href="mailto:shahparv100@gmail.com" className="inline-flex items-center justify-center min-h-[44px] px-3 text-sm sm:text-base text-gray-900 dark:text-white hover:underline font-mono break-all sm:break-normal">
              shahparv100@gmail.com
            </a>
          </div>
        </animated.div>
      </div>
    </section>
  );
}
