import { useState, useEffect, useMemo, useCallback } from 'react';
import { Info, X } from 'lucide-react';
import { NAV_LINKS } from './data/portfolioData';
import { useTheme } from './hooks/useTheme';
import { useActiveSection } from './hooks/useActiveSection';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import './App.css';

/**
 * Root portfolio application assembling all sections, theme toggle,
 * active section tracking, and placeholder link notifications.
 */
function App() {
  const { theme, toggleTheme } = useTheme();
  const sectionIds = useMemo(() => NAV_LINKS.map((link) => link.id), []);
  const activeSection = useActiveSection(sectionIds);
  const [toastMessage, setToastMessage] = useState('');

  const handlePlaceholderLink = useCallback((message) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => {
      setToastMessage('');
    }, 4500);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main id="main-content">
        <Hero onPlaceholderLink={handlePlaceholderLink} />
        <About />
        <Skills />
        <Projects onPlaceholderLink={handlePlaceholderLink} />
        <Education />
        <Contact onPlaceholderLink={handlePlaceholderLink} />
      </main>

      <Footer onPlaceholderLink={handlePlaceholderLink} />
      <BackToTop />

      {toastMessage && (
        <div className="placeholder-toast" role="status" aria-live="polite">
          <Info size={18} className="placeholder-toast__icon" aria-hidden="true" />
          <span className="placeholder-toast__text">{toastMessage}</span>
          <button
            type="button"
            className="placeholder-toast__close"
            onClick={() => setToastMessage('')}
            aria-label="Dismiss notification"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
