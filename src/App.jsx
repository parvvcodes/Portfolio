import { useState, useEffect } from 'react';
import SplashCursor from './components/SplashCursor';
import CustomCursor from './components/CustomCursor';
import RetroTVIntro from './components/RetroTVIntro';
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
  const [introDone, setIntroDone] = useState(false);

  useEffect(() => {
    const handleOpenPrivacy = () => setPrivacyOpen(true);
    window.addEventListener('portfolio:open-privacy', handleOpenPrivacy);
    return () => window.removeEventListener('portfolio:open-privacy', handleOpenPrivacy);
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-light-bg dark:bg-dark-bg text-ink-primary dark:text-ink-dark-primary transition-colors duration-200 ease-craft">
      {!introDone && <RetroTVIntro onComplete={() => setIntroDone(true)} />}
      {introDone && (
        <SplashCursor
          colors={['#72B595', '#4B8269', '#1D352A']}
          rainbow={false}
          colorSpeed={0.6}
          intensity={0.5}
          size={0.8}
          force={0.65}
          swirl={2.5}
          trail={0.75}
          momentum={0.9}
          shading={0.45}
          glow={0.2}
          quality="medium"
          clickSplash={true}
          intro={true}
          contained={false}
          theme="dark"
          zIndex={0}
        />
      )}
      <div className="relative z-10">
        <Navbar />
        <main className="pt-16 bg-transparent">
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
      {introDone && <CustomCursor />}
    </div>
  );
}

export default App;
