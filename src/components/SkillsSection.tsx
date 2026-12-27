import { useState } from 'react';
import { RESUME_DATA } from '../data/resume';
import { SkillConstellation3D } from './SkillConstellation3D';
import { SplitRevealHeading } from './SplitRevealHeading';
import { WordRevealText } from './WordRevealText';

export function SkillsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeCategory = RESUME_DATA.skills[activeIndex] ?? RESUME_DATA.skills[0];

  return (
    <section id="skills" tabIndex={-1} className="section">
      <div className="container">
        <div className="section-header">
          <SplitRevealHeading
            as="h2"
            text="SYSTEMS & CRAFT."
            className="section-title"
          />
          <WordRevealText
            text="Skills organized directly from enterprise delivery across AS400 (IBM i), Mainframe, DB2 partitioning, Java modernization, testing, and AI-assisted workflows. Select any domain to orient the 3D topology."
            className="section-lead"
            staggerMs={32}
          />
        </div>

        <div className="skills-layout">
          <div className="reveal-item">
            <SkillConstellation3D
              activeIndex={activeIndex}
              categoryTitle={activeCategory.title}
              categorySubtitle={activeCategory.subtitle}
            />
          </div>

          <div className="skills-categories">
            {RESUME_DATA.skills.map((category, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={category.id}
                  type="button"
                  className={`skill-category-card glass-panel reveal-item${isActive ? ' is-active' : ''}`}
                  aria-pressed={isActive}
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                >
                  <div className="skill-card-top">
                    <div>
                      <h3 className="skill-card-title">{category.title}</h3>
                      <p className="skill-card-sub">{category.subtitle}</p>
                    </div>
                    <span className="skill-card-index">{category.index}</span>
                  </div>

                  <div className="skill-pills">
                    {category.skills.map((skill) => (
                      <span key={skill} className="skill-pill">
                        {skill}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
