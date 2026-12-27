# Saranya Selvan — Cinematic 3D Developer Portfolio

A responsive, accessible, WebGL-powered developer portfolio built around **Saranya Selvan's** resume as the single source of truth.

## Tech Stack

- **React 19 + TypeScript + Vite**
- **Three.js** for real-time 3D WebGL architectural geometry (`HeroCanvas3D`) and interactive 3D skill topology (`SkillConstellation3D`) with automatic visibility pausing (`IntersectionObserver`) and WebGL fallback
- **Modern Baseline CSS** featuring fluid `clamp()` typography, `dvh` viewport units, `@supports (animation-timeline: view())` scroll-depth animations, native `<dialog>` modals/drawer, `scroll-target-group: auto` scrollspy with `IntersectionObserver` fallback, and `:user-invalid` + `aria-invalid` accessible validation

## Project Structure

```text
src/
├── data/resume.ts                  # Single source of truth for all portfolio content & editable links
├── utils/resumeExport.ts           # Self-contained resume download helper
├── styles/
│   ├── tokens.css                  # Design tokens (obsidian palette, silver & electric-blue accents)
│   ├── global.css                  # Base typography, grain overlay, reveal animations, cursor
│   └── sections.css                # Section & responsive layout styles (320px to 1440px+)
├── components/
│   ├── Preloader.tsx               # Staggered-character intro loader with orbital 3D rings
│   ├── Navbar.tsx                  # Floating scrollspy navbar + native mobile <dialog> drawer
│   ├── HeroCanvas3D.tsx            # Interactive Three.js core & particle field
│   ├── HeroSection.tsx             # 3D perspective hero typography & CTAs
│   ├── AboutSection.tsx            # "BEHIND THE CODE." editorial intro & verified counters
│   ├── SkillConstellation3D.tsx    # Interactive 3D orbital skill node visualization
│   ├── SkillsSection.tsx           # Categorized technical skills
│   ├── ExperienceSection.tsx       # "THE JOURNEY SO FAR." vertical progress timeline
│   ├── ProjectsSection.tsx         # "SELECTED WORKS." 3D cards & case study <dialog>
│   ├── EducationSection.tsx        # Academic degree & verified certifications
│   ├── ContactSection.tsx          # Verified channels, resume export, & validated form
│   ├── ResumeModal.tsx             # Printable / downloadable CV preview modal
│   └── CustomCursor.tsx            # Pointer-fine magnetic cursor ring
└── App.tsx
```

## Customization & Deployment

1. **Edit Portfolio Content or Add Missing Links**
   Update `src/data/resume.ts` to add a `githubUrl`, project `githubUrl` / `liveDemoUrl` links, or additional projects.
2. **Attach Your Original PDF Resume (Optional)**
   Place `Saranya_Selvan_Resume.pdf` inside `public/` and set `resumePdfUrl: '/Saranya_Selvan_Resume.pdf'` in `src/data/resume.ts`. When `resumePdfUrl` is `null`, clicking **Download Resume** generates a formatted standalone HTML resume and **Preview / Print CV** allows saving directly to PDF via browser print.
3. **Email Delivery via Web3Forms (Contact Form)**
   The contact form is integrated with **Web3Forms** (`https://api.web3forms.com/submit`):
   1. Go to [https://web3forms.com/](https://web3forms.com/), enter `saranyaofc21@gmail.com`, and click **Create Access Key**.
   2. Check `saranyaofc21@gmail.com` for your free Access Key.
   3. Copy `.env.example` to `.env` and set `VITE_WEB3FORMS_ACCESS_KEY=your_key_here` (or paste it directly into `web3formsAccessKey` in `src/data/resume.ts`), then restart `npm run dev` / rebuild.

## Commands

```bash
npm install
npm run dev
npm run build
npm run preview
```
