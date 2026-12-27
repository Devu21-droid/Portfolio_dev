import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Github } from 'lucide-react';
import { RESUME_DATA } from '../data/resume';
import { HeroCanvas3D } from './HeroCanvas3D';
import { MagneticAction } from './MagneticAction';
import { SplitRevealHeading } from './SplitRevealHeading';
import { WordRevealText } from './WordRevealText';

interface HeroSectionProps {
  introDone: boolean;
}

export function HeroSection({ introDone }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const roles = RESUME_DATA.identity.rolesForTicker;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || roles.length <= 1) return;

    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const section = sectionRef.current;
    const title = titleRef.current;
    if (!section) return;

    const rect = section.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    section.style.setProperty('--pointer-x', `${xPct.toFixed(1)}%`);
    section.style.setProperty('--pointer-y', `${yPct.toFixed(1)}%`);

    if (title) {
      const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -7;
      const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 9;
      title.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    }
  };

  const handlePointerLeave = () => {
    if (titleRef.current) {
      titleRef.current.style.transform = 'rotateX(0deg) rotateY(0deg)';
    }
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      tabIndex={-1}
      className="hero-section"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <HeroCanvas3D />
      <div className="hero-spotlight" aria-hidden="true" />

      <div className="container">
        <div className="hero-center-stage">
          <div className="hero-meta-row">
            <span className="hero-badge">
              <span className="hero-badge-dot" aria-hidden="true" />
              <span>
                {RESUME_DATA.identity.currentRole} &middot; {RESUME_DATA.identity.currentCompany}
              </span>
            </span>
            <span className="hero-location">{RESUME_DATA.identity.location}</span>
          </div>

          <div className="hero-title-stage">
            <SplitRevealHeading
              as="h1"
              headingRef={titleRef}
              className="hero-title hero-title--single"
              ready={introDone}
              staggerMs={38}
              segments={[
                {
                  text: `${RESUME_DATA.identity.firstName} `,
                  charClassName: 'hero-title-line--metallic',
                },
                {
                  text: RESUME_DATA.identity.lastName,
                  charClassName: 'hero-title-line--accent',
                },
              ]}
            />
          </div>

          <div className="hero-ticker-wrap">
            <span className="hero-ticker-prefix">Focus //</span>
            <span className="hero-ticker-value" aria-live="polite">
              {RESUME_DATA.identity.rolesForTicker[roleIndex]}
            </span>
          </div>

          <WordRevealText
            text={RESUME_DATA.identity.heroIntro}
            className="hero-intro hero-intro--centered"
            ready={introDone}
            staggerMs={32}
          />

          <div className="hero-ctas hero-ctas--centered">
            <MagneticAction href="#projects" className="btn-primary">
              <span>EXPLORE MY WORK</span>
              <ArrowDownRight size={16} aria-hidden="true" />
            </MagneticAction>
            <MagneticAction href="#contact" className="btn-secondary">
              <span>LET’S CONNECT</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </MagneticAction>
            {RESUME_DATA.contact.githubUrl && (
              <MagneticAction
                href={RESUME_DATA.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <Github size={16} aria-hidden="true" />
                <span>GITHUB</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </MagneticAction>
            )}
          </div>
        </div>

        <div className="hero-scroll-hint">
          <a href="#about" className="scroll-indicator">
            <span className="scroll-mouse" aria-hidden="true">
              <span className="scroll-wheel" />
            </span>
            <span>Scroll to explore</span>
          </a>

          <div className="hero-quick-facts">
            <span>3 Yrs Enterprise Experience</span>
            <span>IBM i (AS400) &middot; DB2 &middot; Java</span>
            <span>Claude Certified Developer</span>
          </div>
        </div>
      </div>
    </section>
  );
}
