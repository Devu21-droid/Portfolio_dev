import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface SkillConstellation3DProps {
  activeIndex: number;
  categoryTitle: string;
  categorySubtitle: string;
}

const CLUSTER_COLORS = [0x60a5fa, 0x38bdf8, 0xe2e8f0, 0x3b82f6];
const CLUSTER_ANGLES = [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5];

export function SkillConstellation3D({
  activeIndex,
  categoryTitle,
  categorySubtitle,
}: SkillConstellation3DProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const targetRotRef = useRef(0);
  const activeIdxRef = useRef(activeIndex);

  useEffect(() => {
    activeIdxRef.current = activeIndex;
    targetRotRef.current = CLUSTER_ANGLES[activeIndex % CLUSTER_ANGLES.length];
  }, [activeIndex]);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer: THREE.WebGLRenderer | null = null;
    let rafId = 0;
    let isVisible = true;

    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: window.innerWidth >= 768,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      stage.clientWidth / Math.max(1, stage.clientHeight),
      0.1,
      50
    );
    camera.position.set(0, 0.35, 6.4);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
    renderer.setSize(stage.clientWidth, stage.clientHeight, false);

    const root = new THREE.Group();
    scene.add(root);

    // Central crystalline hub
    const hubGeom = new THREE.OctahedronGeometry(0.65, 0);
    const hubMat = new THREE.MeshBasicMaterial({
      color: 0x60a5fa,
      wireframe: true,
      transparent: true,
      opacity: 0.7,
    });
    const hub = new THREE.Mesh(hubGeom, hubMat);
    root.add(hub);

    // 4 category orbital clusters connected to hub
    const clusterNodes: THREE.Mesh[] = [];
    const nodeMaterials: THREE.Material[] = [];
    const nodeGeom = new THREE.SphereGeometry(0.14, 16, 16);
    const subNodeGeom = new THREE.SphereGeometry(0.065, 12, 12);
    const linePositions: number[] = [];

    for (let i = 0; i < 4; i++) {
      const angle = CLUSTER_ANGLES[i];
      const radius = 2.05;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      const y = (i % 2 === 0 ? 1 : -1) * 0.45;

      const mat = new THREE.MeshBasicMaterial({
        color: CLUSTER_COLORS[i],
      });
      nodeMaterials.push(mat);
      const node = new THREE.Mesh(nodeGeom, mat);
      node.position.set(x, y, z);
      root.add(node);
      clusterNodes.push(node);

      // Connect hub -> cluster node
      linePositions.push(0, 0, 0, x, y, z);

      // Orbiting satellite skill nodes
      for (let j = 0; j < 4; j++) {
        const subAngle = angle + (j - 1.5) * 0.38;
        const subR = radius + 0.65;
        const sx = Math.cos(subAngle) * subR;
        const sz = Math.sin(subAngle) * subR;
        const sy = y + (j % 2 === 0 ? 0.35 : -0.35);

        const subMat = new THREE.MeshBasicMaterial({
          color: 0x94a3b8,
          transparent: true,
          opacity: 0.75,
        });
        nodeMaterials.push(subMat);
        const subNode = new THREE.Mesh(subNodeGeom, subMat);
        subNode.position.set(sx, sy, sz);
        root.add(subNode);
        linePositions.push(x, y, z, sx, sy, sz);
      }
    }

    const lineGeom = new THREE.BufferGeometry();
    lineGeom.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x60a5fa,
      transparent: true,
      opacity: 0.3,
    });
    const filaments = new THREE.LineSegments(lineGeom, lineMat);
    root.add(filaments);

    const orbitRingGeom = new THREE.TorusGeometry(2.05, 0.008, 8, 80);
    const orbitRingMat = new THREE.MeshBasicMaterial({
      color: 0x94a3b8,
      transparent: true,
      opacity: 0.22,
    });
    const orbitRing = new THREE.Mesh(orbitRingGeom, orbitRingMat);
    orbitRing.rotation.x = Math.PI * 0.5;
    root.add(orbitRing);

    const onResize = () => {
      if (!renderer || !stage) return;
      const w = stage.clientWidth;
      const h = Math.max(1, stage.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(stage);

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && !prefersReducedMotion && !rafId) {
          rafId = requestAnimationFrame(animate);
        }
      },
      { threshold: 0.05 }
    );
    io.observe(stage);

    let currentRotY = 0;
    const clock = new THREE.Clock();

    const renderFrame = (t: number) => {
      if (!renderer) return;
      const desired = -targetRotRef.current + (prefersReducedMotion ? 0 : t * 0.14);
      currentRotY += (desired - currentRotY) * 0.08;
      root.rotation.y = currentRotY;
      root.rotation.x = 0.25 + (prefersReducedMotion ? 0 : Math.sin(t * 0.5) * 0.06);
      hub.rotation.y = t * 0.4;

      clusterNodes.forEach((n, idx) => {
        const s = idx === activeIdxRef.current ? 1.45 : 0.9;
        n.scale.setScalar(s);
      });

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

    renderFrame(0.2);
    if (!prefersReducedMotion) {
      rafId = requestAnimationFrame(animate);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      ro.disconnect();
      io.disconnect();
      hubGeom.dispose();
      hubMat.dispose();
      nodeGeom.dispose();
      subNodeGeom.dispose();
      nodeMaterials.forEach((m) => m.dispose());
      lineGeom.dispose();
      lineMat.dispose();
      orbitRingGeom.dispose();
      orbitRingMat.dispose();
      renderer?.dispose();
    };
  }, []);

  return (
    <div ref={stageRef} className="skills-3d-stage glass-panel">
      <canvas
        ref={canvasRef}
        className="skills-3d-canvas"
        aria-hidden="true"
      />
      <div className="skills-3d-caption">
        <p className="skills-3d-caption-title">Active Topology Node</p>
        <p className="skills-3d-caption-sub">
          <strong>{categoryTitle}</strong> — {categorySubtitle}
        </p>
      </div>
    </div>
  );
}
