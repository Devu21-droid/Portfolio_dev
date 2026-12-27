import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { RESUME_DATA } from '../data/resume';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  // rAF-throttled scroll header state & scrollspy for zero synchronous layout thrash
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    let rafId = 0;

    const updateNavState = () => {
      rafId = 0;
      setScrolled(window.scrollY > 36);
      if (!sections.length) return;

      const marker = window.innerHeight * 0.38;
      let bestId = sections[0].id;
      let bestDist = Infinity;

      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= marker && rect.bottom >= marker) {
          bestId = sec.id;
          bestDist = 0;
          break;
        }
        const dist = Math.min(Math.abs(rect.top - marker), Math.abs(rect.bottom - marker));
        if (dist < bestDist) {
          bestDist = dist;
          bestId = sec.id;
        }
      }
      setActiveId(bestId);
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateNavState);
      }
    };

    updateNavState();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  const openMobileMenu = () => {
    const dlg = dialogRef.current;
    if (!dlg || dlg.open) return;
    dlg.showModal();
    setMenuOpen(true);
  };

  const closeMobileMenu = () => {
    const dlg = dialogRef.current;
    if (!dlg || !dlg.open) return;
    dlg.close();
    setMenuOpen(false);
  };

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;

    const onClose = () => setMenuOpen(false);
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
        if (pressedOutside && outside(e)) closeMobileMenu();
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

  return (
    <>
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="nav-shell">
          <a href="#home" className="nav-brand">
            <span className="nav-brand-mark" aria-hidden="true">SS</span>
            <span className="nav-brand-text">{RESUME_DATA.identity.fullName}</span>
          </a>

          <nav className="desktop-nav" aria-label="Primary">
            {NAV_ITEMS.map((item) => {
              const isCurrent = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`desktop-nav-link${isCurrent ? ' target-current' : ''}`}
                  aria-current={isCurrent ? 'true' : 'false'}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={openMobileMenu}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label="Open navigation menu"
            >
              <Menu size={16} aria-hidden="true" />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={dialogRef}
        id="mobile-nav-drawer"
        className="mobile-nav-dialog"
        closedby="any"
        aria-labelledby="mobile-nav-heading"
      >
        <div className="mobile-nav-inner">
          <div className="mobile-nav-top">
            <h2 id="mobile-nav-heading" className="mobile-nav-title">
              Navigation
            </h2>
            <button
              type="button"
              className="dialog-close-btn"
              onClick={closeMobileMenu}
              aria-label="Close navigation menu"
              autoFocus
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile" className="mobile-nav-links">
            {NAV_ITEMS.map((item, idx) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`mobile-nav-link${activeId === item.id ? ' target-current' : ''}`}
                onClick={() => {
                  setActiveId(item.id);
                  closeMobileMenu();
                }}
              >
                <span>{item.label}</span>
                <span className="mobile-nav-index">0{idx + 1}</span>
              </a>
            ))}
          </nav>

          <div className="mobile-nav-footer">
            <a
              href={`mailto:${RESUME_DATA.contact.email}`}
              className="btn-secondary"
              onClick={closeMobileMenu}
            >
              {RESUME_DATA.contact.email}
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
