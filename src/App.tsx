import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { CustomCursor } from './components/CustomCursor';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { Preloader } from './components/Preloader';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { RESUME_DATA } from './data/resume';

export function App() {
  const [introDone, setIntroDone] = useState(false);
  const handlePreloaderComplete = useCallback(() => setIntroDone(true), []);

  // Bidirectional scroll-triggered reveal observer (always visible if observer unsupported or reduced motion)
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !('IntersectionObserver' in window)) return;

    document.documentElement.classList.add('reveal-ready');
    const items = Array.from(document.querySelectorAll<HTMLElement>('.reveal-item'));

    // Initialize initial states cleanly relative to viewport
    const vh = window.innerHeight;
    items.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh && rect.bottom > 0) {
        el.setAttribute('data-reveal-state', 'visible');
      } else {
        el.setAttribute('data-reveal-state', rect.top < 0 ? 'above' : 'below');
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-reveal-state', 'visible');
          } else {
            const state = entry.boundingClientRect.top < 0 ? 'above' : 'below';
            entry.target.setAttribute('data-reveal-state', state);
          }
        }
      },
      { threshold: 0.04, rootMargin: '-12px 0px -12px 0px' }
    );

    items.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div className="grain-overlay" aria-hidden="true" />
      <CustomCursor />

      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {!introDone && <Preloader onComplete={handlePreloaderComplete} />}

      <Navbar />

      <main id="main-content">
        <HeroSection introDone={introDone} />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>
            &copy; {new Date().getFullYear()} {RESUME_DATA.identity.fullName}
          </span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem' }}>
            <a
              href={RESUME_DATA.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'var(--accent-blue-bright)', textDecoration: 'none' }}
            >
              LinkedIn Profile
            </a>
            {RESUME_DATA.contact.githubUrl && (
              <a
                href={RESUME_DATA.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--accent-blue-bright)', textDecoration: 'none' }}
              >
                GitHub Profile
              </a>
            )}
          </div>
          <span>
            {RESUME_DATA.identity.title} &middot; {RESUME_DATA.identity.location}
          </span>
        </div>
      </footer>
    </>
  );
}

export default App;
