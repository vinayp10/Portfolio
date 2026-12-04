import { useEffect } from 'react';
import About from './Components/About';
import Certifications from './Components/Certifications';
import DsaStats from './Components/DsaStats';
import Footer from './Components/Footer';
import Hero from './Components/Hero';
import Navbar from './Components/Navbar';
import Projects from './Components/Projects';
import Skill from './Components/Skill';
import Contact from './Components/contact';
import './App.css';

function App() {
  // Progressive-enhancement fallback for scroll entry animations when View Timeline isn't supported
  useEffect(() => {
    const supportsViewTimeline = CSS.supports(
      '(animation-timeline: view()) and (animation-range: entry)'
    );
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (supportsViewTimeline || prefersReducedMotion) return;

    const elements = document.querySelectorAll('.reveal-on-scroll');
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 }
    );

    elements.forEach((el) => {
      el.classList.add('reveal-fallback-ready');
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <About />
        <Skill />
        <Projects />
        <Certifications />
        <DsaStats />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
