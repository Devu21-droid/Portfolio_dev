import { useEffect, useRef, useState } from 'react';
import { RESUME_DATA } from '../data/resume';

interface PreloaderProps {
  onComplete: () => void;
}

/** Exact visible duration before the loading overlay begins fading out (10 seconds). */
const LOADING_DURATION_MS = 10_000;
const FADE_OUT_MS = 650;

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  windFactor: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  opacity: number;
  depth: 0 | 1 | 2;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const snowCanvasRef = useRef<HTMLCanvasElement>(null);
  const doneRef = useRef(false);

  /**
   * 10-Second Loading Timer:
   * Updates the progress bar smoothly from 0% to 100% over LOADING_DURATION_MS (10,000ms).
   * Once 10 seconds elapse, switches `exiting` to true (triggering CSS `opacity: 0` fade-out)
   * and invokes `onComplete` after FADE_OUT_MS to unmount the loading overlay cleanly.
   */
  useEffect(() => {
    const startTime = performance.now();
    let rafId = 0;
    let completeTimeout = 0;

    const fadeTimeout = window.setTimeout(() => {
      if (doneRef.current) return;
      doneRef.current = true;
      setProgress(100);
      setExiting(true);
      completeTimeout = window.setTimeout(onComplete, FADE_OUT_MS);
    }, LOADING_DURATION_MS);

    const updateProgress = (now: number) => {
      const elapsed = now - startTime;
      const ratio = Math.min(1, elapsed / LOADING_DURATION_MS);
      setProgress(Math.round(ratio * 100));
      if (ratio < 1 && !doneRef.current) {
        rafId = requestAnimationFrame(updateProgress);
      }
    };

    rafId = requestAnimationFrame(updateProgress);

    return () => {
      window.clearTimeout(fadeTimeout);
      if (completeTimeout) window.clearTimeout(completeTimeout);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [onComplete]);

  /**
   * Realistic Multi-Depth Winter Snowfall & Thin Bottom Snow Layer:
   * - Uses 3 parallax depth planes (distant crisp flakes, mid soft flakes, foreground bokeh flakes)
   *   with organic wind gusts, flutter, and radial-gradient softness.
   * - Draws a thin, undulating snow drift layer along the bottom edge (`~14-24px`) so flakes
   *   settle naturally into the ground snow without obscuring UI controls.
   */
  useEffect(() => {
    const canvas = snowCanvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;

    // Pre-render 3 soft radial snowflake sprites for fast 60fps drawing
    const createFlakeSprite = (size: number, innerAlpha: number) => {
      const off = document.createElement('canvas');
      off.width = size * 2;
      off.height = size * 2;
      const octx = off.getContext('2d');
      if (octx) {
        const g = octx.createRadialGradient(size, size, 0, size, size, size);
        g.addColorStop(0, `rgba(245, 250, 255, ${innerAlpha})`);
        g.addColorStop(0.55, `rgba(220, 238, 255, ${innerAlpha * 0.55})`);
        g.addColorStop(1, 'rgba(200, 228, 255, 0)');
        octx.fillStyle = g;
        octx.beginPath();
        octx.arc(size, size, size, 0, Math.PI * 2);
        octx.fill();
      }
      return off;
    };

    const sprites = [
      createFlakeSprite(6, 0.72),
      createFlakeSprite(10, 0.88),
      createFlakeSprite(16, 0.75),
    ];

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    const totalFlakes = width < 768 ? 90 : 145;
    const flakes: Snowflake[] = Array.from({ length: totalFlakes }, (_, idx) => {
      const depth = (idx % 6 === 0 ? 2 : idx % 2 === 0 ? 1 : 0) as 0 | 1 | 2;
      const radius =
        depth === 0
          ? Math.random() * 1.3 + 0.9
          : depth === 1
            ? Math.random() * 2.1 + 1.8
            : Math.random() * 3.0 + 3.0;
      const speedY =
        depth === 0
          ? Math.random() * 0.45 + 0.35
          : depth === 1
            ? Math.random() * 0.65 + 0.75
            : Math.random() * 0.85 + 1.25;
      const opacity =
        depth === 0
          ? Math.random() * 0.25 + 0.22
          : depth === 1
            ? Math.random() * 0.32 + 0.42
            : Math.random() * 0.28 + 0.32;

      return {
        x: Math.random() * width,
        y: Math.random() * height,
        radius,
        speedY,
        windFactor: depth === 0 ? 0.35 : depth === 1 ? 0.7 : 1.15,
        swayAmp: Math.random() * 0.55 + 0.2,
        swayFreq: Math.random() * 0.0018 + 0.0009,
        phase: Math.random() * Math.PI * 2,
        opacity,
        depth,
      };
    });

    // Organic height profile for the thin snow layer along the bottom edge
    const getSnowBankHeight = (x: number) => {
      const base = width < 768 ? 14 : 18;
      return (
        base +
        Math.sin(x * 0.007) * 4.5 +
        Math.cos(x * 0.017 + 1.3) * 2.5
      );
    };

    const drawBottomSnowLayer = () => {
      const step = 12;
      // Back subtle translucent crest
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let x = 0; x <= width + step; x += step) {
        const y = height - (getSnowBankHeight(x + 90) + 4);
        ctx.lineTo(x, y);
      }
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fillStyle = 'rgba(186, 218, 248, 0.26)';
      ctx.fill();

      // Main crisp thin snow blanket
      const grad = ctx.createLinearGradient(0, height - 30, 0, height);
      grad.addColorStop(0, 'rgba(240, 247, 255, 0.94)');
      grad.addColorStop(0.45, 'rgba(214, 232, 252, 0.92)');
      grad.addColorStop(1, 'rgba(165, 198, 232, 0.95)');

      ctx.save();
      ctx.shadowColor = 'rgba(191, 224, 255, 0.45)';
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let x = 0; x <= width + step; x += step) {
        const y = height - getSnowBankHeight(x);
        ctx.lineTo(x, y);
      }
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.restore();
    };

    let lastTime = performance.now();

    const renderFrame = (now: number) => {
      const dt = Math.min(32, Math.max(8, now - lastTime)) / 16.667;
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      // Gentle ambient winter breeze
      const globalWind = Math.sin(now * 0.00035) * 0.42 + 0.16;

      for (const flake of flakes) {
        if (!prefersReducedMotion) {
          flake.y += flake.speedY * dt;
          flake.x +=
            (globalWind * flake.windFactor +
              Math.sin(now * flake.swayFreq + flake.phase) * flake.swayAmp) *
            dt;

          const bankTop = height - getSnowBankHeight(flake.x) + 3;
          if (flake.y >= bankTop) {
            flake.y = -flake.radius * 2 - Math.random() * 18;
            flake.x = Math.random() * width;
          }
          if (flake.x > width + 10) flake.x = -10;
          if (flake.x < -10) flake.x = width + 10;
        }

        const drawSize = flake.radius * 2.2;
        ctx.globalAlpha = flake.opacity;
        ctx.drawImage(
          sprites[flake.depth],
          flake.x - drawSize,
          flake.y - drawSize,
          drawSize * 2,
          drawSize * 2
        );
      }

      ctx.globalAlpha = 1;
      drawBottomSnowLayer();

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    if (prefersReducedMotion) {
      renderFrame(performance.now());
    } else {
      rafId = requestAnimationFrame(renderFrame);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  const words = RESUME_DATA.identity.fullName.split(' ');
  let charCounter = 0;

  return (
    <div
      className={`preloader preloader--winter${exiting ? ' is-exiting' : ''}`}
      role="status"
      aria-label="Loading SARANYA S portfolio"
      inert={exiting}
    >
      {/* Lightweight non-interactive snowfall & thin snow ground layer */}
      <canvas
        ref={snowCanvasRef}
        className="preloader-snow-canvas"
        aria-hidden="true"
      />

      <div className="preloader-inner preloader-inner--winter">
        <div className="preloader-header">
          <p className="preloader-name" aria-label={RESUME_DATA.identity.fullName}>
            {words.map((word, wIdx) => (
              <span key={wIdx} className="preloader-word">
                {word.split('').map((char, cIdx) => {
                  const index = charCounter++;
                  return (
                    <span
                      key={cIdx}
                      className="preloader-char"
                      style={{ '--char-index': index } as React.CSSProperties}
                    >
                      {char}
                    </span>
                  );
                })}
              </span>
            ))}
          </p>

          <p className="preloader-role">
            {RESUME_DATA.identity.title} &middot; IBM i (AS400) &amp; Java
          </p>

          <div className="preloader-progress-wrap">
            <div className="preloader-progress-meta">
              <span>WINTER EDITION &middot; LOADING</span>
              <span>{progress}%</span>
            </div>
            <div className="preloader-progress-track">
              <div
                className="preloader-progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        <div className="preloader-character-wrap">
          <div className="preloader-snow-shadow" aria-hidden="true" />
          <img
            src="/avatar-suit.png"
            alt="Saranya S portrait"
            className="preloader-character-img"
            width={756}
            height={1344}
          />
        </div>
      </div>

      {/* Foreground snow lip wrapping cleanly across the bottom edge so her feet rest in the snow */}
      <svg
        className="preloader-snow-foreground"
        viewBox="0 0 1440 36"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="snowForegroundGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f1f7ff" stopOpacity="0.92" />
            <stop offset="55%" stopColor="#d7e8fb" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#aac8eb" stopOpacity="0.98" />
          </linearGradient>
        </defs>
        <path
          d="M0,18 C180,8 340,26 540,16 C720,7 910,25 1110,15 C1270,7 1370,19 1440,14 L1440,36 L0,36 Z"
          fill="url(#snowForegroundGrad)"
        />
      </svg>
    </div>
  );
}
