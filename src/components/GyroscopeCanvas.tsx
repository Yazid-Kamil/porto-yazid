import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { soundEngine } from '../utils/sound';

interface GyroscopeCanvasProps {
  bias?: number; // -1 (Creative left) to +1 (Engineering right)
  onPulse?: () => void;
  className?: string;
}

export const GyroscopeCanvas: React.FC<GyroscopeCanvasProps> = ({
  bias = 0,
  onPulse,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const biasRef = useRef(bias);
  const onPulseRef = useRef(onPulse);
  const [webglReady, setWebglReady] = useState(false);
  const [webglError, setWebglError] = useState(false);

  useEffect(() => {
    biasRef.current = bias;
  }, [bias]);

  useEffect(() => {
    onPulseRef.current = onPulse;
  }, [onPulse]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let rafId = 0;

    try {
      const width = container.clientWidth || 320;
      const height = container.clientHeight || 320;

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;

      const canvas = renderer.domElement;
      canvas.style.width = '100%';
      canvas.style.height = '100%';
      canvas.style.display = 'block';
      container.appendChild(canvas);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
      camera.position.set(0, 0.15, 7.6);

      // Lighting: warm brass key, cool cobalt rim, subtle ambient fill
      const ambient = new THREE.AmbientLight(0xffffff, 0.55);
      scene.add(ambient);

      const keyLight = new THREE.DirectionalLight(0xfff3d6, 3.2);
      keyLight.position.set(4, 5, 5);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0x3b82f6, 2.4);
      rimLight.position.set(-5, -2, 4);
      scene.add(rimLight);

      const backLight = new THREE.PointLight(0xe5a93c, 3.2, 16);
      backLight.position.set(0, 2.5, -4);
      scene.add(backLight);

      const rootGroup = new THREE.Group();
      scene.add(rootGroup);

      // Materials: Brushed Brass, Dark Anodized Titanium, Obsidian Core
      const brassMat = new THREE.MeshStandardMaterial({
        color: 0xe5a93c,
        metalness: 0.88,
        roughness: 0.22,
        emissive: new THREE.Color(0x7a4e0c),
        emissiveIntensity: 0.18,
      });

      const darkMetalMat = new THREE.MeshStandardMaterial({
        color: 0x262c38,
        metalness: 0.85,
        roughness: 0.3,
      });

      const obsidianCoreMat = new THREE.MeshPhysicalMaterial({
        color: 0x0c1017,
        metalness: 0.3,
        roughness: 0.14,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        emissive: new THREE.Color(0xe5a93c),
        emissiveIntensity: 0.12,
      });

      const cobaltAccentMat = new THREE.MeshStandardMaterial({
        color: 0x3b82f6,
        metalness: 0.65,
        roughness: 0.2,
        emissive: new THREE.Color(0x1d4ed8),
        emissiveIntensity: 0.45,
      });

      // Outer gimbal ring
      const outerRing = new THREE.Mesh(new THREE.TorusGeometry(1.95, 0.055, 24, 96), darkMetalMat);
      rootGroup.add(outerRing);

      // Middle gimbal ring
      const midRing = new THREE.Mesh(new THREE.TorusGeometry(1.52, 0.045, 20, 84), brassMat);
      midRing.rotation.x = Math.PI / 3;
      rootGroup.add(midRing);

      // Inner orbital ring
      const innerRing = new THREE.Mesh(new THREE.TorusGeometry(1.12, 0.032, 16, 72), darkMetalMat);
      innerRing.rotation.y = Math.PI / 2.5;
      rootGroup.add(innerRing);

      // Central Obsidian Icosahedron + Brass Wireframe Cage
      const coreGeo = new THREE.IcosahedronGeometry(0.76, 0);
      const coreMesh = new THREE.Mesh(coreGeo, obsidianCoreMat);
      rootGroup.add(coreMesh);

      const cageGeo = new THREE.IcosahedronGeometry(0.79, 0);
      const edgesGeo = new THREE.EdgesGeometry(cageGeo);
      const cageLines = new THREE.LineSegments(
        edgesGeo,
        new THREE.LineBasicMaterial({ color: 0xe5a93c, transparent: true, opacity: 0.8 })
      );
      rootGroup.add(cageLines);

      // Pivot pins on outer ring
      const pinGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.24, 16);
      const pinTop = new THREE.Mesh(pinGeo, brassMat);
      pinTop.position.set(0, 1.95, 0);
      const pinBot = new THREE.Mesh(pinGeo, brassMat);
      pinBot.position.set(0, -1.95, 0);
      rootGroup.add(pinTop, pinBot);

      // Orbiting cobalt & brass nodes
      const nodeGeo = new THREE.SphereGeometry(0.075, 16, 16);
      const nodeA = new THREE.Mesh(nodeGeo, cobaltAccentMat);
      nodeA.position.set(1.52, 0, 0);
      midRing.add(nodeA);

      const nodeB = new THREE.Mesh(nodeGeo, brassMat);
      nodeB.position.set(-1.12, 0, 0);
      innerRing.add(nodeB);

      // Pointer & drag interaction
      let isDragging = false;
      let prevX = 0;
      let prevY = 0;
      let velX = 0;
      let velY = 0;
      let pointerNormX = 0;
      let pointerNormY = 0;
      let isHovered = false;
      let pulseTime = -1;

      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const onPointerMove = (e: PointerEvent) => {
        const rect = container.getBoundingClientRect();
        pointerNormX = ((e.clientX - (rect.left + rect.width / 2)) / (window.innerWidth / 2)) || 0;
        pointerNormY = ((e.clientY - (rect.top + rect.height / 2)) / (window.innerHeight / 2)) || 0;

        if (isDragging) {
          const dx = e.clientX - prevX;
          const dy = e.clientY - prevY;
          rootGroup.rotation.y += dx * 0.008;
          rootGroup.rotation.x += dy * 0.008;
          velY = dx * 0.004;
          velX = dy * 0.004;
          prevX = e.clientX;
          prevY = e.clientY;
        }
      };

      const onPointerDown = (e: PointerEvent) => {
        isDragging = true;
        prevX = e.clientX;
        prevY = e.clientY;
        pulseTime = performance.now();
        soundEngine.play('pulse');
        onPulseRef.current?.();
      };

      const onPointerUp = () => {
        isDragging = false;
      };

      const onPointerEnter = () => {
        isHovered = true;
        soundEngine.play('hover');
      };

      const onPointerLeave = () => {
        isHovered = false;
        isDragging = false;
      };

      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('pointerup', onPointerUp);
      canvas.addEventListener('pointerdown', onPointerDown);
      canvas.addEventListener('pointerenter', onPointerEnter);
      canvas.addEventListener('pointerleave', onPointerLeave);

      const resizeObserver = new ResizeObserver(() => {
        if (!renderer) return;
        const w = Math.max(1, container.clientWidth);
        const h = Math.max(1, container.clientHeight);
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      });
      resizeObserver.observe(container);

      setWebglReady(true);

      let last = performance.now();
      const tick = (now: number) => {
        rafId = requestAnimationFrame(tick);
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        const elapsed = now / 1000;

        const hoverFactor = isHovered ? 1 : 0;
        const pulseElapsed = pulseTime > 0 ? (now - pulseTime) / 1000 : 99;
        const pulseBoost = pulseElapsed < 0.9 ? Math.sin((pulseElapsed / 0.9) * Math.PI) : 0;

        if (!isDragging) {
          rootGroup.rotation.y += velY;
          rootGroup.rotation.x += velX;
          velX *= Math.exp(-dt * 4);
          velY *= Math.exp(-dt * 4);

          if (!reducedMotion) {
            const targetY = biasRef.current * 0.45 + pointerNormX * 0.25 + Math.sin(elapsed * 0.5) * 0.12;
            const targetX = pointerNormY * 0.18 + Math.cos(elapsed * 0.4) * 0.08;
            rootGroup.rotation.y += (targetY - rootGroup.rotation.y) * Math.min(1, dt * 2.5);
            rootGroup.rotation.x += (targetX - rootGroup.rotation.x) * Math.min(1, dt * 2.5);
          }
        }

        if (!reducedMotion) {
          outerRing.rotation.y = elapsed * 0.35 + pulseBoost * 1.4;
          midRing.rotation.z = elapsed * 0.55 + pulseBoost * 2.0;
          midRing.rotation.x = Math.PI / 3 + Math.sin(elapsed * 0.6) * 0.15;
          innerRing.rotation.x = elapsed * 0.8 + pulseBoost * 2.5;
          coreMesh.rotation.y = -elapsed * 0.45;
          coreMesh.rotation.x = Math.sin(elapsed * 0.5) * 0.25;
          cageLines.rotation.copy(coreMesh.rotation);
          rootGroup.position.y = Math.sin(elapsed * 1.4) * 0.08;
        }

        const scaleTarget = 1 + hoverFactor * 0.05 + pulseBoost * 0.09;
        rootGroup.scale.lerp(new THREE.Vector3(scaleTarget, scaleTarget, scaleTarget), Math.min(1, dt * 8));

        brassMat.emissiveIntensity = 0.18 + hoverFactor * 0.25 + pulseBoost * 0.65;
        obsidianCoreMat.emissiveIntensity = 0.12 + hoverFactor * 0.2 + pulseBoost * 0.7;

        renderer?.render(scene, camera);
      };

      rafId = requestAnimationFrame(tick);

      return () => {
        cancelAnimationFrame(rafId);
        resizeObserver.disconnect();
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerup', onPointerUp);
        canvas.removeEventListener('pointerdown', onPointerDown);
        canvas.removeEventListener('pointerenter', onPointerEnter);
        canvas.removeEventListener('pointerleave', onPointerLeave);
        coreGeo.dispose();
        cageGeo.dispose();
        edgesGeo.dispose();
        pinGeo.dispose();
        nodeGeo.dispose();
        brassMat.dispose();
        darkMetalMat.dispose();
        obsidianCoreMat.dispose();
        cobaltAccentMat.dispose();
        renderer?.dispose();
        if (canvas.parentElement === container) {
          container.removeChild(canvas);
        }
      };
    } catch {
      setWebglError(true);
    }
  }, []);

  return (
    <div
      ref={containerRef}
      aria-label="Interactive 3D Kinetic Gyroscope. Drag to rotate or click to pulse."
      role="img"
      className={`relative select-none cursor-grab active:cursor-grabbing ${className}`}
    >
      {(!webglReady || webglError) && (
        <div className="flex h-full w-full items-center justify-center">
          <svg viewBox="0 0 200 200" className="h-48 w-48" aria-hidden="true">
            <circle cx="100" cy="100" r="76" fill="none" stroke="#E5A93C" strokeWidth="2" />
            <ellipse cx="100" cy="100" rx="76" ry="28" fill="none" stroke="#3B82F6" strokeWidth="1.5" />
            <polygon points="100,56 138,100 100,144 62,100" fill="#090B0E" stroke="#E5A93C" strokeWidth="1.5" />
          </svg>
        </div>
      )}
    </div>
  );
};
