import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutMe from './components/AboutMe';
import TechStack from './components/TechStack';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CookieConsent from './components/CookieConsent';
import PrivacyModal from './components/PrivacyModal';
import './App.css';

function App() {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  useEffect(() => {
    const handleOpenPrivacy = () => setPrivacyOpen(true);
    window.addEventListener('portfolio:open-privacy', handleOpenPrivacy);
    return () => window.removeEventListener('portfolio:open-privacy', handleOpenPrivacy);
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-light-bg dark:bg-dark-bg text-ink-primary dark:text-ink-dark-primary transition-colors duration-200 ease-craft">
      <Navbar />
      <main className="pt-16">
        <Hero />
        <AboutMe />
        <TechStack />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <CookieConsent />
      <PrivacyModal isOpen={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </div>
  );
}

export default App;
