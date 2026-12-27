import { useEffect, useRef, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { RESUME_DATA, type ResumeMetric } from '../data/resume';
import { SplitRevealHeading } from './SplitRevealHeading';
import { WordRevealText } from './WordRevealText';

function AnimatedCounter({ metric }: { metric: ResumeMetric }) {
  const ref = useRef<HTMLDivElement>(null);
  const [display, setDisplay] = useState(metric.value);

  useEffect(() => {
    const el = ref.current;
    if (!el || metric.numericTarget === undefined) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let animated = false;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || animated) return;
        animated = true;
        const target = metric.numericTarget!;
        const start = performance.now();
        const duration = 900;

        const step = (now: number) => {
          const p = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          const current = Math.round(eased * target);
          setDisplay(`${metric.prefix ?? ''}${current}${metric.suffix ?? ''}`);
          if (p < 1) requestAnimationFrame(step);
          else setDisplay(metric.value);
        };
        requestAnimationFrame(step);
        io.disconnect();
      },
      { threshold: 0.35 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [metric]);

  return (
    <div ref={ref} className="metric-card glass-panel reveal-item scroll-depth-card">
      <div className="metric-value">{display}</div>
      <div className="metric-label">{metric.label}</div>
      <div className="metric-source">{metric.sourceNote}</div>
    </div>
  );
}

export function AboutSection() {
  return (
    <section id="about" tabIndex={-1} className="section">
      <div className="container">
        <div className="section-header">
          <SplitRevealHeading
            as="h2"
            text={RESUME_DATA.about.heading}
            className="section-title"
          />
        </div>

        <div className="about-grid">
          <div className="about-editorial">
            {RESUME_DATA.about.paragraphs.map((para, index) => (
              <WordRevealText
                key={index}
                text={para}
                className={`about-paragraph${index === 0 ? ' about-paragraph--lead' : ''}`}
                staggerMs={28}
              />
            ))}

            <div className="strengths-block reveal-item">
              <h3 className="strengths-heading">Verified Core Strengths</h3>
              <ul className="strengths-list">
                {RESUME_DATA.about.strengths.map((item) => (
                  <li key={item} className="strength-pill">
                    <CheckCircle2 size={14} color="#60a5fa" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="metrics-grid">
            {RESUME_DATA.about.metrics.map((metric) => (
              <AnimatedCounter key={metric.label} metric={metric} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
