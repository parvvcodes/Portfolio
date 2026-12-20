import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutMe from './components/AboutMe';
import TechStack from './components/TechStack';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

function App() {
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
    </div>
  );
}

export default App;
