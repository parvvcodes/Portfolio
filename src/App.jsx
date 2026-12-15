import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutMe from './components/AboutMe';
import TechStack from './components/TechStack';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import './App.css';

function App() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-light-bg dark:bg-dark-bg transition-colors duration-300">
      <Navbar />
      <main className="pt-16 lg:pt-0 lg:pl-20">
        <Hero />
        <AboutMe />
        <TechStack />
        <Projects />
        <Experience />
        <Contact />
        <Footer />
      </main>
    </div>
  );
}

export default App;
