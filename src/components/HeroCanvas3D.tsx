import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function HeroCanvas3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSmallViewport = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer | null = null;
    let rafId = 0;
    let isVisible = true;

    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: !isSmallViewport,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      50,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      100
    );
    camera.position.set(0, 1.8, 7.5);
    camera.lookAt(0, -0.3, 0);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSmallViewport ? 1.5 : 2));
    renderer.setSize(container.clientWidth, container.clientHeight, false);

    // Subtle undulating 3D horizon wave field (positioned low so center typography stays crisp)
    const cols = isSmallViewport ? 28 : 44;
    const rows = isSmallViewport ? 16 : 24;
    const waveCount = cols * rows;
    const wavePositions = new Float32Array(waveCount * 3);
    const waveColors = new Float32Array(waveCount * 3);

    const colorSilver = new THREE.Color(0xcbd5e1);
    const colorBlue = new THREE.Color(0x3b82f6);
    const colorCyan = new THREE.Color(0x38bdf8);

    let idx = 0;
    for (let ix = 0; ix < cols; ix++) {
      for (let iz = 0; iz < rows; iz++) {
        const x = (ix - cols / 2) * 0.42;
        const z = (iz - rows / 2) * 0.42 - 1.2;
        const y = -2.1;

        wavePositions[idx * 3] = x;
        wavePositions[idx * 3 + 1] = y;
        wavePositions[idx * 3 + 2] = z;

        const mixRatio = iz / Math.max(1, rows - 1);
        const c = colorBlue.clone().lerp(mixRatio > 0.5 ? colorCyan : colorSilver, mixRatio * 0.75);
        waveColors[idx * 3] = c.r;
        waveColors[idx * 3 + 1] = c.g;
        waveColors[idx * 3 + 2] = c.b;
        idx++;
      }
    }

    const waveGeom = new THREE.BufferGeometry();
    waveGeom.setAttribute('position', new THREE.BufferAttribute(wavePositions, 3));
    waveGeom.setAttribute('color', new THREE.BufferAttribute(waveColors, 3));

    const waveMat = new THREE.PointsMaterial({
      size: isSmallViewport ? 0.045 : 0.038,
      vertexColors: true,
      transparent: true,
      opacity: 0.48,
    });

    const wavePoints = new THREE.Points(waveGeom, waveMat);
    scene.add(wavePoints);

    // Sparse ambient dust particles high in depth
    const dustCount = isSmallViewport ? 70 : 140;
    const dustPositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPositions[i * 3] = (Math.random() - 0.5) * 16;
      dustPositions[i * 3 + 1] = (Math.random() - 0.2) * 8;
      dustPositions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;
    }
    const dustGeom = new THREE.BufferGeometry();
    dustGeom.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
    const dustMat = new THREE.PointsMaterial({
      color: 0x93c5fd,
      size: 0.024,
      transparent: true,
      opacity: 0.32,
    });
    const dust = new THREE.Points(dustGeom, dustMat);
    scene.add(dust);

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointer.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.targetY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!renderer || !container) return;
      const w = container.clientWidth;
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };

    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(container);

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && !prefersReducedMotion && !rafId) {
          rafId = requestAnimationFrame(animate);
        }
      },
      { threshold: 0.02 }
    );
    io.observe(container);

    const clock = new THREE.Clock();

    const renderFrame = (elapsed: number) => {
      if (!renderer) return;
      pointer.x += (pointer.targetX - pointer.x) * 0.04;
      pointer.y += (pointer.targetY - pointer.y) * 0.04;

      const posAttr = waveGeom.getAttribute('position') as THREE.BufferAttribute;
      let i = 0;
      for (let ix = 0; ix < cols; ix++) {
        for (let iz = 0; iz < rows; iz++) {
          const y =
            -2.15 +
            Math.sin((ix * 0.32) + elapsed * 0.85) * 0.24 +
            Math.cos((iz * 0.36) + elapsed * 0.65) * 0.22;
          posAttr.setY(i, y);
          i++;
        }
      }
      posAttr.needsUpdate = true;

      camera.position.x = pointer.x * 0.45;
      camera.position.y = 1.8 + pointer.y * 0.22;
      camera.lookAt(0, -0.35, 0);

      dust.rotation.y = elapsed * 0.015 + pointer.x * 0.04;
      renderer.render(scene, camera);
    };

    const animate = () => {
      rafId = 0;
      if (!isVisible || document.hidden || prefersReducedMotion) return;
      renderFrame(clock.getElapsedTime());
      rafId = requestAnimationFrame(animate);
    };

    const onVisibilityChange = () => {
      if (!document.hidden && isVisible && !prefersReducedMotion && !rafId) {
        rafId = requestAnimationFrame(animate);
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    renderFrame(0.4);
    if (!prefersReducedMotion) {
      rafId = requestAnimationFrame(animate);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      resizeObserver.disconnect();
      io.disconnect();
      waveGeom.dispose();
      waveMat.dispose();
      dustGeom.dispose();
      dustMat.dispose();
      renderer?.dispose();
    };
  }, []);

  return (
    <div ref={containerRef} className="hero-webgl-wrap" aria-hidden="true">
      <div className="hero-fallback-mesh" />
      <canvas ref={canvasRef} className="hero-webgl-canvas" />
    </div>
  );
}
