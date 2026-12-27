import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ExternalLink, Lock, X } from 'lucide-react';
import { RESUME_DATA, type ProjectItem } from '../data/resume';
import { SplitRevealHeading } from './SplitRevealHeading';
import { WordRevealText } from './WordRevealText';

function ProjectVisualPreview({ projectId }: { projectId: string }) {
  if (projectId === 'modernization') {
    return (
      <svg
        viewBox="0 0 640 400"
        className="project-preview-svg"
        role="img"
        aria-label="Architectural diagram illustrating reverse engineering of 100+ legacy AS400 programs into structured technical documentation for Java migration"
      >
        <defs>
          <linearGradient id="mod-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0e1628" />
            <stop offset="100%" stopColor="#07090f" />
          </linearGradient>
          <linearGradient id="mod-beam" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#64748b" />
            <stop offset="50%" stopColor="#60a5fa" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>
        </defs>
        <rect width="640" height="400" fill="url(#mod-bg)" />
        {/* Subtle blueprint grid */}
        <g stroke="rgba(148,163,184,0.08)" strokeWidth="1">
          <path d="M0 80H640M0 160H640M0 240H640M0 320H640" />
          <path d="M128 0V400M256 0V400M384 0V400M512 0V400" />
        </g>
        {/* Legacy AS400 Monolith */}
        <rect
          x="48"
          y="105"
          width="165"
          height="190"
          rx="12"
          fill="rgba(15,23,42,0.9)"
          stroke="rgba(148,163,184,0.4)"
          strokeWidth="1.5"
        />
        <text x="68" y="140" fill="#94a3b8" fontSize="12" fontFamily="monospace">
          AS400 / RPGLE
        </text>
        <text x="68" y="168" fill="#f8fafc" fontSize="18" fontWeight="700" fontFamily="sans-serif">
          100+ Programs
        </text>
        <rect x="68" y="192" width="124" height="8" rx="4" fill="rgba(148,163,184,0.22)" />
        <rect x="68" y="210" width="96" height="8" rx="4" fill="rgba(148,163,184,0.22)" />
        <rect x="68" y="228" width="112" height="8" rx="4" fill="rgba(148,163,184,0.22)" />
        <text x="68" y="268" fill="#60a5fa" fontSize="12" fontFamily="monospace">
          150K+ LOC &middot; 300+ Rules
        </text>

        {/* Transformation Flow */}
        <path
          d="M225 200 C285 200, 290 128, 365 128"
          fill="none"
          stroke="url(#mod-beam)"
          strokeWidth="2"
        />
        <path
          d="M225 200 H365"
          fill="none"
          stroke="url(#mod-beam)"
          strokeWidth="2.5"
        />
        <path
          d="M225 200 C285 200, 290 272, 365 272"
          fill="none"
          stroke="url(#mod-beam)"
          strokeWidth="2"
        />
        <circle cx="295" cy="200" r="24" fill="#0b1220" stroke="#60a5fa" strokeWidth="1.5" />
        <text x="295" y="204" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontFamily="monospace">
          DOCS
        </text>

        {/* Structured Documentation Artifacts for Java Developers */}
        {[
          { y: 92, label: 'Business Logic Specs', sub: 'Rules & Edge Cases' },
          { y: 164, label: 'Data Flow Blueprints', sub: 'DB2 & Program Flows' },
          { y: 236, label: 'Java Migration Guides', sub: 'Ready for Java Devs' },
        ].map((item, idx) => (
          <g key={idx}>
            <rect
              x="368"
              y={item.y}
              width="224"
              height="60"
              rx="10"
              fill="rgba(30,41,59,0.72)"
              stroke="rgba(96,165,250,0.45)"
              strokeWidth="1.2"
            />
            <circle cx="390" cy={item.y + 30} r="5" fill="#38bdf8" />
            <text x="406" y={item.y + 26} fill="#f8fafc" fontSize="13" fontWeight="600" fontFamily="sans-serif">
              {item.label}
            </text>
            <text x="406" y={item.y + 44} fill="#93c5fd" fontSize="11" fontFamily="monospace">
              {item.sub}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 640 400"
      className="project-preview-svg"
      role="img"
      aria-label="Architectural diagram illustrating IBM i DB2 partitioned tables retaining 100M+ coupon sales records across 10 years"
    >
      <defs>
        <linearGradient id="db-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0a1929" />
          <stop offset="100%" stopColor="#06080e" />
        </linearGradient>
      </defs>
      <rect width="640" height="400" fill="url(#db-bg)" />
      <g stroke="rgba(56,189,248,0.09)" strokeWidth="1">
        <path d="M0 100H640M0 200H640M0 300H640" />
        <path d="M160 0V400M320 0V400M480 0V400" />
      </g>

      {/* Partitioned Table Shards */}
      {[
        { x: 52, year: '2020–2022', cap: 'Partition P1' },
        { x: 204, year: '2023–2025', cap: 'Partition P2' },
        { x: 356, year: '2026–2030', cap: 'Partition P3' },
      ].map((p, idx) => (
        <g key={idx}>
          <rect
            x={p.x}
            y="84"
            width="132"
            height="146"
            rx="10"
            fill="rgba(15,23,42,0.88)"
            stroke="rgba(56,189,248,0.48)"
            strokeWidth="1.4"
          />
          <text x={p.x + 16} y="114" fill="#38bdf8" fontSize="11" fontFamily="monospace">
            IBM i DB2
          </text>
          <text x={p.x + 16} y="140" fill="#f8fafc" fontSize="15" fontWeight="700" fontFamily="sans-serif">
            {p.cap}
          </text>
          <text x={p.x + 16} y="162" fill="#94a3b8" fontSize="12" fontFamily="monospace">
            {p.year}
          </text>
          <rect x={p.x + 16} y="182" width="100" height="6" rx="3" fill="#3b82f6" opacity="0.6" />
          <rect x={p.x + 16} y="196" width="84" height="6" rx="3" fill="#38bdf8" opacity="0.45" />
        </g>
      ))}

      {/* Right Summary Metric Node */}
      <rect
        x="508"
        y="84"
        width="92"
        height="146"
        rx="10"
        fill="rgba(59,130,246,0.16)"
        stroke="#60a5fa"
        strokeWidth="1.4"
      />
      <text x="554" y="138" textAnchor="middle" fill="#ffffff" fontSize="20" fontWeight="800" fontFamily="sans-serif">
        100M+
      </text>
      <text x="554" y="160" textAnchor="middle" fill="#93c5fd" fontSize="11" fontFamily="monospace">
        RECORDS
      </text>
      <text x="554" y="190" textAnchor="middle" fill="#4ade80" fontSize="13" fontWeight="700" fontFamily="monospace">
        +400%
      </text>

      {/* Bottom Accuracy Bar */}
      <rect
        x="52"
        y="264"
        width="548"
        height="72"
        rx="12"
        fill="rgba(12,18,30,0.9)"
        stroke="rgba(148,163,184,0.28)"
      />
      <text x="76" y="295" fill="#f8fafc" fontSize="14" fontWeight="700" fontFamily="sans-serif">
        Direct Original Sales Lookup Engine
      </text>
      <text x="76" y="317" fill="#93c5fd" fontSize="12" fontFamily="monospace">
        $150K+ annual over-refund loss eliminated &middot; 0% discrepancy (&gt;2 yrs)
      </text>
    </svg>
  );
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const openProjectModal = (project: ProjectItem) => {
    setSelectedProject(project);
    const dlg = dialogRef.current;
    if (dlg && !dlg.open) {
      dlg.showModal();
    }
  };

  const closeProjectModal = () => {
    const dlg = dialogRef.current;
    if (dlg && dlg.open) {
      dlg.close();
    }
  };

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    const onClose = () => setSelectedProject(null);
    dlg.addEventListener('close', onClose);

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const outside = (e: PointerEvent) => {
        const r = dlg.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      const onDown = (e: PointerEvent) => {
        pressedOutside = outside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && outside(e)) closeProjectModal();
      };
      dlg.addEventListener('pointerdown', onDown);
      dlg.addEventListener('pointerup', onUp);
      return () => {
        dlg.removeEventListener('close', onClose);
        dlg.removeEventListener('pointerdown', onDown);
        dlg.removeEventListener('pointerup', onUp);
      };
    }

    return () => dlg.removeEventListener('close', onClose);
  }, []);

  const handleCardPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -5;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
    card.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
  };

  const handleCardPointerLeave = (e: React.PointerEvent<HTMLElement>) => {
    e.currentTarget.style.transform = '';
  };

  return (
    <section id="projects" tabIndex={-1} className="section">
      <div className="container">
        <div className="section-header">
          <SplitRevealHeading
            as="h2"
            text="SELECTED WORKS."
            className="section-title"
          />
          <WordRevealText
            text="High-impact enterprise modernization and IBM i DB2 architecture initiatives delivered with measurable scale, accuracy, and operational continuity."
            className="section-lead"
            staggerMs={34}
          />
        </div>

        <div className="projects-grid">
          {RESUME_DATA.projects.map((project) => (
            <article
              key={project.id}
              className="project-card glass-panel reveal-item scroll-depth-card"
              onPointerMove={handleCardPointerMove}
              onPointerLeave={handleCardPointerLeave}
            >
              <div className="project-preview">
                <ProjectVisualPreview projectId={project.id} />
                <span className="project-preview-badge">
                  {project.index} / {project.category}
                </span>
              </div>

              <div className="project-body">
                <div>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-subtitle">{project.subtitle}</p>
                  <WordRevealText
                    text={project.overview}
                    className="project-overview"
                    staggerMs={30}
                  />
                </div>

                <div className="project-metrics-strip">
                  {project.verifiedMetrics.slice(0, 3).map((m) => (
                    <div key={m.label}>
                      <div className="project-metric-val">{m.value}</div>
                      <div className="project-metric-lbl">{m.label}</div>
                    </div>
                  ))}
                </div>

                <div className="tech-tag-row">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-footer">
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => openProjectModal(project)}
                  >
                    <span>Inspect Case Study</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </button>

                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary"
                    >
                      <span>Repository</span>
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  ) : (
                    <span
                      className="tech-tag"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                    >
                      <Lock size={12} aria-hidden="true" />
                      <span>Enterprise Internal</span>
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="project-dialog"
        closedby="any"
        aria-labelledby="project-modal-title"
      >
        {selectedProject && (
          <>
            <div className="project-dialog-header">
              <div>
                <p className="dialog-section-label">
                  {selectedProject.index} / {selectedProject.category}
                </p>
                <h2 id="project-modal-title" className="project-dialog-title">
                  {selectedProject.title}
                </h2>
              </div>
              <button
                type="button"
                className="dialog-close-btn"
                onClick={closeProjectModal}
                aria-label="Close case study"
                autoFocus
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="project-dialog-body">
              <div className="project-preview" style={{ borderRadius: '12px' }}>
                <ProjectVisualPreview projectId={selectedProject.id} />
              </div>

              <div>
                <h3 className="dialog-section-label">Project Overview</h3>
                <p className="about-paragraph">{selectedProject.overview}</p>
              </div>

              <div>
                <h3 className="dialog-section-label">My Contribution</h3>
                <p className="about-paragraph">{selectedProject.contribution}</p>
              </div>

              <div>
                <h3 className="dialog-section-label">Key Deliverables &amp; Outcomes</h3>
                <ul className="timeline-bullets">
                  {selectedProject.keyFeatures.map((feat, i) => (
                    <li key={i}>{feat}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="dialog-section-label">Verified Impact</h3>
                <div className="project-metrics-strip">
                  {selectedProject.verifiedMetrics.map((m) => (
                    <div key={m.label}>
                      <div className="project-metric-val">{m.value}</div>
                      <div className="project-metric-lbl">{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="dialog-section-label">Technologies Used</h3>
                <div className="tech-tag-row">
                  {selectedProject.technologies.map((tech) => (
                    <span key={tech} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="form-honest-note">
                {selectedProject.githubUrl || selectedProject.liveDemoUrl ? (
                  <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                    {selectedProject.githubUrl && (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary"
                      >
                        View on GitHub <ExternalLink size={14} aria-hidden="true" />
                      </a>
                    )}
                    {selectedProject.liveDemoUrl && (
                      <a
                        href={selectedProject.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary"
                      >
                        Live Demo <ExternalLink size={14} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                ) : (
                  <span>{selectedProject.availabilityNote}</span>
                )}
              </div>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
