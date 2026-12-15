import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  FileText,
  Grid,
  Orbit,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import {
  CERTIFICATES,
  CertificateCategory,
  CertificateRecord,
  STUDIO_INFO,
} from '../data/portfolioData';
import { CertificatePlate } from './CertificatePlate';
import { SiteFooter } from './SiteFooter';
import { soundEngine } from '../utils/sound';

interface CertificateVaultProps {
  onSwitchToEngineering: () => void;
}

type ViewMode = 'orbit' | 'grid';
type ModalPreviewMode = 'image' | 'pdf';
type Quat = [number, number, number, number];
const ID_QUAT: Quat = [1, 0, 0, 0];

const CERT_CATEGORIES: CertificateCategory[] = [
  'All',
  'Security & Compliance',
  'Networking & Systems',
  'Data & Visualization',
];

function mulQuat(q1: Quat, q2: Quat): Quat {
  const [w1, x1, y1, z1] = q1;
  const [w2, x2, y2, z2] = q2;
  return [
    w1 * w2 - x1 * x2 - y1 * y2 - z1 * z2,
    w1 * x2 + x1 * w2 + y1 * z2 - z1 * y2,
    w1 * y2 - x1 * z2 + y1 * w2 + z1 * x2,
    w1 * z2 + x1 * y2 - y1 * x2 + z1 * w2,
  ];
}

function axisAngleQuat(ax: number, ay: number, az: number, angle: number): Quat {
  const half = angle / 2;
  const s = Math.sin(half);
  return [Math.cos(half), ax * s, ay * s, az * s];
}

function normalizeQuat(q: Quat): Quat {
  const len = Math.hypot(q[0], q[1], q[2], q[3]);
  return len === 0 ? ID_QUAT : [q[0] / len, q[1] / len, q[2] / len, q[3] / len];
}

function quatToMatrix3(q: Quat): number[] {
  const [w, x, y, z] = q;
  return [
    1 - 2 * (y * y + z * z),
    2 * (x * y - w * z),
    2 * (x * z + w * y),
    2 * (x * y + w * z),
    1 - 2 * (x * x + z * z),
    2 * (y * z - w * x),
    2 * (x * z - w * y),
    2 * (y * z + w * x),
    1 - 2 * (x * x + y * y),
  ];
}

export const CertificateVault: React.FC<CertificateVaultProps> = ({
  onSwitchToEngineering,
}) => {
  const [viewMode, setViewMode] = useState<ViewMode>('orbit');
  const [activeCategory, setActiveCategory] = useState<CertificateCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Modal documentation detail state
  const [inspectedCert, setInspectedCert] = useState<CertificateRecord | null>(null);
  const [modalPreviewMode, setModalPreviewMode] = useState<ModalPreviewMode>('image');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // 3D Orbit state
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const selectedRef = useRef<number | null>(null);
  selectedRef.current = selectedIndex;

  const sphereCoords = useMemo(() => {
    const count = CERTIFICATES.length;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    return Array.from({ length: count }, (_, i) => {
      const y = count === 1 ? 0 : 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = i * goldenAngle;
      return {
        x: Math.cos(theta) * r,
        y: 0.86 * y,
        z: Math.sin(theta) * r,
      };
    });
  }, []);

  const orientationRef = useRef<Quat>(axisAngleQuat(0.18, 0.96, 0, 0.35));
  const velRef = useRef({ vx: 0.0011, vy: 0.0022 });
  const focusProgressRef = useRef(0);

  const resetOrbit = useCallback(() => {
    soundEngine.play('close');
    setSelectedIndex(null);
    orientationRef.current = axisAngleQuat(0.18, 0.96, 0, 0.35);
    velRef.current = { vx: 0.0011, vy: 0.0022 };
  }, []);

  const closeOrbitSelection = useCallback(() => {
    if (selectedRef.current !== null) {
      soundEngine.play('close');
      setSelectedIndex(null);
    }
  }, []);

  // Category counts & filtered certificates for Grid view
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: CERTIFICATES.length };
    for (const cert of CERTIFICATES) {
      counts[cert.category] = (counts[cert.category] || 0) + 1;
    }
    return counts;
  }, []);

  const uniqueIssuersCount = useMemo(
    () => new Set(CERTIFICATES.map((c) => c.issuer)).size,
    []
  );

  const uniqueCategoriesCount = useMemo(
    () => new Set(CERTIFICATES.map((c) => c.category)).size,
    []
  );

  const filteredCerts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CERTIFICATES.filter((c) => {
      const matchCat = activeCategory === 'All' || c.category === activeCategory;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        c.title.toLowerCase().includes(q) ||
        c.issuer.toLowerCase().includes(q) ||
        (c.credentialId?.toLowerCase().includes(q) ?? false) ||
        c.competencies.some((comp) => comp.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, searchQuery]);

  // Keyboard shortcuts
  const navigateModal = useCallback(
    (dir: -1 | 1) => {
      if (!inspectedCert) return;
      const list = viewMode === 'grid' && filteredCerts.length > 0 ? filteredCerts : CERTIFICATES;
      const idx = list.findIndex((c) => c.id === inspectedCert.id);
      if (idx === -1) return;
      const nextIdx = (idx + dir + list.length) % list.length;
      soundEngine.play('hit');
      setInspectedCert(list[nextIdx]);
    },
    [inspectedCert, viewMode, filteredCerts]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (inspectedCert) {
          soundEngine.play('close');
          setInspectedCert(null);
        } else {
          closeOrbitSelection();
        }
      } else if (inspectedCert && e.key === 'ArrowRight') {
        navigateModal(1);
      } else if (inspectedCert && e.key === 'ArrowLeft') {
        navigateModal(-1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [inspectedCert, closeOrbitSelection, navigateModal]);

  // 3D Orbit loop (runs only when viewMode === 'orbit')
  useEffect(() => {
    if (viewMode !== 'orbit') return;
    const stage = stageRef.current;
    if (!stage) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let isDragging = false;
    let dragDistance = 0;
    let lastX = 0;
    let lastY = 0;
    let rafId = 0;
    let lastTime = performance.now();

    const onPointerDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest('[data-hud]')) return;
      isDragging = true;
      dragDistance = 0;
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      dragDistance += Math.hypot(dx, dy);
      lastX = e.clientX;
      lastY = e.clientY;

      if (selectedRef.current !== null && dragDistance > 16) {
        setSelectedIndex(null);
      }

      const yaw = axisAngleQuat(0, 1, 0, dx * 0.0042);
      const pitch = axisAngleQuat(1, 0, 0, -dy * 0.0042);
      orientationRef.current = normalizeQuat(mulQuat(mulQuat(yaw, pitch), orientationRef.current));
      velRef.current = {
        vx: dx * 0.0026,
        vy: -dy * 0.0026,
      };
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      if (
        dragDistance < 6 &&
        selectedRef.current !== null &&
        !(e.target as HTMLElement).closest('[data-space-card]')
      ) {
        closeOrbitSelection();
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (selectedRef.current !== null) return;
      velRef.current.vx += e.deltaX * 0.00004 + e.deltaY * 0.00003;
      velRef.current.vy += e.deltaY * 0.000015;
    };

    stage.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);
    stage.addEventListener('wheel', onWheel, { passive: true });

    const renderFrame = (now: number) => {
      rafId = requestAnimationFrame(renderFrame);
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const stageW = stage.clientWidth || 1200;
      const stageH = stage.clientHeight || 800;
      const radius = Math.min(stageW, stageH) * (stageW < 640 ? 0.35 : 0.32);

      const activeIdx = selectedRef.current;
      const targetFocus = activeIdx !== null ? 1 : 0;
      focusProgressRef.current +=
        (targetFocus - focusProgressRef.current) * Math.min(1, dt * 8);
      const focusT = focusProgressRef.current;

      if (!isDragging && activeIdx === null) {
        const autoSpeed = reducedMotion ? 0 : 0.0013;
        const stepYaw = axisAngleQuat(0, 1, 0, velRef.current.vx + autoSpeed);
        const stepPitch = axisAngleQuat(1, 0, 0, velRef.current.vy);
        orientationRef.current = normalizeQuat(
          mulQuat(mulQuat(stepYaw, stepPitch), orientationRef.current)
        );
        velRef.current.vx *= Math.exp(-dt * 2.6);
        velRef.current.vy *= Math.exp(-dt * 2.6);
      }

      const mat = quatToMatrix3(orientationRef.current);

      for (let i = 0; i < CERTIFICATES.length; i++) {
        const el = cardRefs.current[i];
        const coord = sphereCoords[i];
        const cert = CERTIFICATES[i];
        if (!el || !coord || !cert) continue;

        const rx = mat[0] * coord.x + mat[1] * coord.y + mat[2] * coord.z;
        const ry = mat[3] * coord.x + mat[4] * coord.y + mat[5] * coord.z;
        const rz = mat[6] * coord.x + mat[7] * coord.y + mat[8] * coord.z;

        const depthNorm = (rz + 1) / 2;
        const baseScale = 0.64 + 0.4 * depthNorm;
        const responsiveWidth = Math.min(
          cert.baseWidth,
          Math.max(132, (cert.baseWidth * stageW) / 1200)
        );

        let tx = rx * radius;
        let ty = ry * radius;
        let scale = baseScale;
        let opacity = 0.45 + 0.55 * depthNorm;
        let zIndex = Math.round(depthNorm * 100);

        if (activeIdx !== null) {
          if (i === activeIdx) {
            tx = tx * (1 - focusT);
            ty = ty * (1 - focusT) - 28 * focusT;
            const maxCardW = Math.min(430, stageW * 0.78);
            const targetScale = maxCardW / responsiveWidth;
            scale = baseScale + (targetScale - baseScale) * focusT;
            opacity = 1;
            zIndex = 200;
          } else {
            opacity = opacity * (1 - focusT * 0.84);
            scale = baseScale * (1 - focusT * 0.14);
          }
        }

        el.style.width = `${responsiveWidth}px`;
        el.style.transform = `translate3d(-50%, -50%, 0) translate3d(${tx}px, ${ty}px, 0) scale(${scale})`;
        el.style.opacity = String(opacity);
        el.style.zIndex = String(zIndex);
      }
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      stage.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      stage.removeEventListener('wheel', onWheel);
    };
  }, [viewMode, sphereCoords, closeOrbitSelection]);

  const activeOrbitCert: CertificateRecord | null =
    selectedIndex !== null ? CERTIFICATES[selectedIndex] : null;
  const hoveredOrbitCert: CertificateRecord | null =
    hoveredIndex !== null ? CERTIFICATES[hoveredIndex] : null;
  const captionCert = activeOrbitCert ?? hoveredOrbitCert;

  const handleOrbitCardClick = (index: number) => {
    const cert = CERTIFICATES[index];
    if (selectedIndex === index) {
      soundEngine.play('hit');
      setInspectedCert(cert);
      return;
    }
    soundEngine.play('open');
    setSelectedIndex(index);
  };

  const handleCopyCredential = (credentialId: string) => {
    navigator.clipboard?.writeText(credentialId).catch(() => {});
    soundEngine.play('hit');
    setCopiedId(credentialId);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === credentialId ? null : prev));
    }, 1800);
  };

  return (
    <div className="min-h-svh bg-[#090B0E] pt-16 text-[#F4F6FB]">
      {viewMode === 'orbit' ? (
        /* 3D ORBITING CERTIFICATE SPHERE VIEW */
        <div
          ref={stageRef}
          className="relative h-[calc(100svh-4rem)] w-full overflow-hidden select-none cursor-grab active:cursor-grabbing"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(229,169,60,0.08)_0%,rgba(9,11,14,0)_62%)]"
          />

          {/* Top Workspace Mode Toolbar */}
          <div
            data-hud
            className="relative z-20 mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-6 pt-5"
          >
            <p className="font-mono text-xs text-[#8D95A5]">
              Dokumentasi Sertifikat · {CERTIFICATES.length} Verified Credentials
            </p>

            <div className="flex items-center border border-[#1E2430] bg-[#101319] p-0.5 text-xs">
              <button
                type="button"
                onClick={() => setViewMode('orbit')}
                className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap bg-[#E5A93C] px-3 py-1.5 font-semibold text-[#090B0E]"
              >
                <Orbit className="h-3.5 w-3.5" aria-hidden="true" />
                <span>3D Orbit</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.play('hit');
                  setViewMode('grid');
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap px-3 py-1.5 text-[#8D95A5] transition-colors hover:text-[#F4F6FB]"
              >
                <Grid className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Document Grid</span>
              </button>
            </div>
          </div>

          {/* 3D Floating Certificate Cards */}
          <div className="relative h-full w-full">
            <div className="absolute top-[46%] left-1/2 h-0 w-0">
              {CERTIFICATES.map((cert, idx) => {
                const isSelected = selectedIndex === idx;
                return (
                  <button
                    key={cert.id}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    type="button"
                    data-space-card
                    aria-label={`${cert.title} — ${cert.issuer}`}
                    onMouseEnter={() => {
                      setHoveredIndex(idx);
                      soundEngine.play('hover');
                    }}
                    onMouseLeave={() => setHoveredIndex(null)}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOrbitCardClick(idx);
                    }}
                    style={{
                      aspectRatio: `${cert.aspectWidth} / ${cert.aspectHeight}`,
                    }}
                    className={`group absolute top-0 left-0 cursor-pointer overflow-hidden border bg-[#101319] text-left shadow-2xl transition-[border-color] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5A93C] ${
                      isSelected
                        ? 'border-[#E5A93C]'
                        : 'border-[#1E2430] hover:border-[#E5A93C]/70'
                    }`}
                  >
                    <CertificatePlate certificate={cert} compact className="h-full w-full" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Focused Overview Card */}
          {activeOrbitCert && (
            <div
              data-hud
              role="dialog"
              aria-label={`${activeOrbitCert.title} overview`}
              className="animate-rise fixed inset-x-0 bottom-16 z-30 mx-auto flex max-w-lg flex-col items-center px-6"
            >
              <div className="w-full border border-[#1E2430] bg-[#101319]/95 p-5 shadow-2xl backdrop-blur-md">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs text-[#E5A93C]">
                      {activeOrbitCert.issuer} · {activeOrbitCert.issuedDate}
                    </p>
                    <h2 className="mt-1 font-display text-lg font-semibold text-[#F4F6FB]">
                      {activeOrbitCert.title}
                    </h2>
                    {activeOrbitCert.credentialId && (
                      <p className="mt-0.5 font-mono text-[11px] text-[#8D95A5] tabular-nums">
                        ID: {activeOrbitCert.credentialId}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={closeOrbitSelection}
                    aria-label="Close inspection"
                    className="cursor-pointer border border-[#1E2430] p-1.5 text-[#8D95A5] hover:border-[#E5A93C]/60 hover:text-[#F4F6FB]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#8D95A5]">
                  {activeOrbitCert.summary}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-[#1E2430] pt-3">
                  <span className="text-[11px] text-[#8D95A5]">
                    {activeOrbitCert.hoursOrScore}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.play('hit');
                      setInspectedCert(activeOrbitCert);
                    }}
                    className="inline-flex cursor-pointer items-center gap-1.5 bg-[#E5A93C] px-3.5 py-1.5 text-xs font-semibold text-[#090B0E] transition-opacity hover:opacity-90"
                  >
                    Open Documentation
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Bottom Spatial Caption & Quick Controls */}
          <div
            data-hud
            className="fixed inset-x-0 bottom-0 z-20 flex h-12 items-center justify-between border-t border-[#1E2430] bg-[#090B0E]/90 px-6 text-xs backdrop-blur-md"
          >
            <div className="flex min-w-0 items-center gap-2 truncate">
              {captionCert ? (
                <>
                  <span className="truncate font-medium text-[#F4F6FB]">
                    {captionCert.title}
                  </span>
                  <span aria-hidden="true" className="text-[#8D95A5]">
                    ·
                  </span>
                  <span className="truncate text-[#E5A93C]">
                    {captionCert.issuer}
                  </span>
                </>
              ) : (
                <span className="truncate text-[#8D95A5]">
                  Drag to orbit · Click any certificate to inspect credentials
                </span>
              )}
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={resetOrbit}
                className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap text-[#8D95A5] transition-colors hover:text-[#F4F6FB]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset Orbit</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.play('open');
                  onSwitchToEngineering();
                }}
                className="hidden cursor-pointer whitespace-nowrap font-medium text-[#E5A93C] underline-offset-4 hover:underline sm:inline-block"
              >
                Open Engineering
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* ARCHIVAL DOCUMENT GRID VIEW */
        <>
          <main className="mx-auto max-w-[1200px] px-6 pt-10 pb-24">
            {/* Editorial Header + View Mode Switcher */}
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <div className="max-w-3xl">
                <p className="font-mono text-xs text-[#E5A93C]">
                  Dokumentasi Sertifikat · {STUDIO_INFO.creator} · 2023–2026
                </p>
                <h1 className="mt-4 text-balance font-display text-4xl leading-[1.08] font-bold tracking-tight text-[#F4F6FB] sm:text-5xl md:text-6xl">
                  Verified credentials, standards compliance and technical training.
                </h1>
              </div>

              <div className="flex items-center self-start border border-[#1E2430] bg-[#101319] p-0.5 text-xs shrink-0 lg:self-end">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.play('open');
                    setViewMode('orbit');
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap px-3.5 py-2 text-[#8D95A5] transition-colors hover:text-[#F4F6FB]"
                >
                  <Orbit className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>3D Orbit</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap bg-[#E5A93C] px-3.5 py-2 font-semibold text-[#090B0E]"
                >
                  <Grid className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Document Grid</span>
                </button>
              </div>
            </div>

            {/* Summary KPI Strip */}
            <div className="mt-10 grid grid-cols-2 gap-6 border-y border-[#1E2430] py-6 sm:grid-cols-4">
              <div>
                <p className="font-display text-2xl font-bold tabular-nums text-[#F4F6FB]">
                  {String(CERTIFICATES.length).padStart(2, '0')}
                </p>
                <p className="mt-1 text-xs text-[#8D95A5]">Verified Certificates</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold tabular-nums text-[#F4F6FB]">
                  {String(uniqueCategoriesCount).padStart(2, '0')}
                </p>
                <p className="mt-1 text-xs text-[#8D95A5]">Core Disciplines</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold tabular-nums text-[#F4F6FB]">
                  {String(uniqueIssuersCount).padStart(2, '0')}
                </p>
                <p className="mt-1 text-xs text-[#8D95A5]">Issuing Institutions</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold tabular-nums text-[#E5A93C]">
                  2023–2026
                </p>
                <p className="mt-1 text-xs text-[#8D95A5]">Archive Span</p>
              </div>
            </div>

            {/* Filter Tabs & Search Toolbar */}
            <div className="mt-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div
                role="tablist"
                aria-label="Filter certificates by category"
                className="flex flex-wrap items-center gap-2"
              >
                {CERT_CATEGORIES.map((cat) => {
                  const active = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      role="tab"
                      aria-selected={active}
                      type="button"
                      onClick={() => {
                        soundEngine.play('hit');
                        setActiveCategory(cat);
                      }}
                      className={`inline-flex cursor-pointer items-baseline gap-2 whitespace-nowrap shrink-0 border px-3.5 py-2 text-xs font-medium transition-colors ${
                        active
                          ? 'border-[#E5A93C] bg-[#E5A93C] text-[#090B0E]'
                          : 'border-[#1E2430] bg-[#101319] text-[#8D95A5] hover:border-[#E5A93C]/50 hover:text-[#F4F6FB]'
                      }`}
                    >
                      <span>{cat}</span>
                      <span className="tabular-nums opacity-75">
                        {categoryCounts[cat] ?? 0}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full md:w-64">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#8D95A5]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search title, issuer, or ID…"
                  aria-label="Search certificates"
                  className="w-full border border-[#1E2430] bg-[#101319] py-2 pr-3 pl-9 text-xs text-[#F4F6FB] placeholder:text-[#8D95A5] focus:border-[#E5A93C] focus:outline-none"
                />
              </div>
            </div>

            {/* Certificate Grid */}
            {filteredCerts.length === 0 ? (
              <div className="mt-14 border border-[#1E2430] bg-[#101319] p-12 text-center">
                <p className="font-display text-xl font-semibold text-[#F4F6FB]">
                  No certificates match your filter
                </p>
                <p className="mt-2 text-xs text-[#8D95A5]">
                  Clear the search query or select All categories.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('All');
                    setSearchQuery('');
                  }}
                  className="mt-5 cursor-pointer bg-[#E5A93C] px-4 py-2 text-xs font-semibold text-[#090B0E]"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <section className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {filteredCerts.map((cert) => (
                  <article key={cert.id} className="group flex flex-col">
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.play('open');
                        setInspectedCert(cert);
                      }}
                      className="w-full cursor-pointer overflow-hidden border border-[#1E2430] bg-[#101319] text-left transition-colors duration-200 hover:border-[#E5A93C]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5A93C]"
                    >
                      <div className="aspect-[4/3] w-full transition-transform duration-300 ease-out group-hover:scale-[1.015]">
                        <CertificatePlate certificate={cert} className="h-full w-full" />
                      </div>
                    </button>

                    <div className="mt-3.5 flex items-baseline justify-between gap-4">
                      <div className="min-w-0">
                        <h2 className="truncate font-display text-lg font-semibold text-[#F4F6FB]">
                          <button
                            type="button"
                            onClick={() => {
                              soundEngine.play('open');
                              setInspectedCert(cert);
                            }}
                            className="cursor-pointer text-left hover:text-[#E5A93C]"
                          >
                            {cert.title}
                          </button>
                        </h2>
                        <p className="mt-1 truncate text-xs text-[#8D95A5]">
                          <span>{cert.issuer}</span>
                          <span aria-hidden="true" className="mx-1.5">
                            ·
                          </span>
                          <span>{cert.hoursOrScore}</span>
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-3">
                        {cert.credentialId && (
                          <button
                            type="button"
                            onClick={() => handleCopyCredential(cert.credentialId!)}
                            title="Copy Credential ID"
                            className="inline-flex cursor-pointer items-center gap-1 font-mono text-[11px] tabular-nums text-[#8D95A5] transition-colors hover:text-[#E5A93C]"
                          >
                            {copiedId === cert.credentialId ? (
                              <>
                                <Check className="h-3 w-3 text-[#E5A93C]" />
                                <span className="text-[#E5A93C]">Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3" />
                                <span>ID</span>
                              </>
                            )}
                          </button>
                        )}
                        <a
                          href={cert.pdfUrl}
                          download
                          title="Download PDF Certificate"
                          className="inline-flex items-center gap-1 font-mono text-[11px] text-[#8D95A5] transition-colors hover:text-[#E5A93C]"
                        >
                          <Download className="h-3 w-3" />
                          <span>PDF</span>
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </section>
            )}
          </main>

          <SiteFooter />
        </>
      )}

      {/* Full Certificate Documentation Modal */}
      {inspectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={inspectedCert.title}
          onClick={() => {
            soundEngine.play('close');
            setInspectedCert(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#090B0E]/85 p-4 backdrop-blur-md sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-rise relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden border border-[#1E2430] bg-[#101319] text-[#F4F6FB] shadow-2xl lg:flex-row"
          >
            <button
              type="button"
              onClick={() => {
                soundEngine.play('close');
                setInspectedCert(null);
              }}
              aria-label="Close certificate documentation"
              className="absolute top-4 right-4 z-20 cursor-pointer border border-[#1E2430] bg-[#090B0E]/85 p-2 text-[#F4F6FB] transition-colors hover:border-[#E5A93C] hover:text-[#E5A93C]"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Left Framed Certificate Preview (Certificate Image or Original PDF) */}
            <div className="flex flex-1 flex-col bg-[#090B0E] p-4 sm:p-6">
              <div className="mb-3 flex items-center justify-between gap-3 pr-10">
                <div className="inline-flex border border-[#1E2430] bg-[#101319] p-0.5 text-[11px]">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.play('hit');
                      setModalPreviewMode('image');
                    }}
                    className={`cursor-pointer px-3 py-1 font-medium transition-colors ${
                      modalPreviewMode === 'image'
                        ? 'bg-[#E5A93C] text-[#090B0E]'
                        : 'text-[#8D95A5] hover:text-[#F4F6FB]'
                    }`}
                  >
                    Certificate Image
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.play('hit');
                      setModalPreviewMode('pdf');
                    }}
                    className={`inline-flex cursor-pointer items-center gap-1.5 px-3 py-1 font-medium transition-colors ${
                      modalPreviewMode === 'pdf'
                        ? 'bg-[#E5A93C] text-[#090B0E]'
                        : 'text-[#8D95A5] hover:text-[#F4F6FB]'
                    }`}
                  >
                    <FileText className="h-3 w-3" aria-hidden="true" />
                    <span>Original PDF</span>
                  </button>
                </div>

                <span className="hidden font-mono text-[11px] text-[#8D95A5] sm:inline">
                  {inspectedCert.issuerCode}
                </span>
              </div>

              <div className="flex flex-1 items-center justify-center">
                {modalPreviewMode === 'image' ? (
                  <div className="flex h-[48vh] w-full items-center justify-center overflow-hidden border border-[#1E2430] bg-white p-3 shadow-sm lg:h-[68vh]">
                    <img
                      key={inspectedCert.id}
                      src={inspectedCert.imageUrl}
                      alt={`${inspectedCert.title} — ${inspectedCert.issuer}`}
                      className="h-full w-full bg-white object-contain"
                    />
                  </div>
                ) : (
                  <div className="h-[48vh] w-full overflow-hidden border border-[#1E2430] bg-white shadow-sm lg:h-[68vh]">
                    <iframe
                      key={`${inspectedCert.id}-pdf`}
                      src={`${inspectedCert.pdfUrl}#view=FitH`}
                      title={inspectedCert.title}
                      className="h-full w-full border-0"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Right Documentation Metadata & PDF Actions Panel */}
            <div className="flex w-full shrink-0 flex-col justify-between overflow-y-auto border-t border-[#1E2430] bg-[#101319] p-6 sm:p-8 lg:w-[400px] lg:border-t-0 lg:border-l">
              <div>
                <p className="font-mono text-xs text-[#E5A93C]">
                  {inspectedCert.category} · {inspectedCert.issuedDate}
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold leading-tight text-[#F4F6FB]">
                  {inspectedCert.title}
                </h2>
                <p className="mt-1.5 text-xs text-[#8D95A5]">
                  Issued by {inspectedCert.issuer} · Status: {inspectedCert.validUntil}
                </p>

                {inspectedCert.credentialId ? (
                  <div className="mt-5 flex items-center justify-between border border-[#1E2430] bg-[#090B0E] px-3.5 py-2.5">
                    <div className="min-w-0">
                      <p className="text-[11px] text-[#8D95A5]">Credential / Certificate No.</p>
                      <p className="truncate font-mono text-xs tabular-nums text-[#F4F6FB]">
                        {inspectedCert.credentialId}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyCredential(inspectedCert.credentialId!)}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 border border-[#1E2430] bg-[#101319] px-2.5 py-1 text-xs text-[#F4F6FB] hover:border-[#E5A93C] hover:text-[#E5A93C]"
                    >
                      {copiedId === inspectedCert.credentialId ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#E5A93C]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                ) : (
                  <div className="mt-5 border border-[#1E2430] bg-[#090B0E] px-3.5 py-2.5">
                    <p className="text-[11px] text-[#8D95A5]">Document Type</p>
                    <p className="font-mono text-xs text-[#F4F6FB]">
                      Official PDF Certificate · {inspectedCert.issuedDate}
                    </p>
                  </div>
                )}

                <p className="mt-5 text-sm leading-relaxed text-[#F4F6FB]/90">
                  {inspectedCert.summary}
                </p>

                <div className="mt-6 border-t border-[#1E2430] pt-5">
                  <p className="text-xs font-medium text-[#8D95A5]">
                    Verified Competencies
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#F4F6FB]">
                    {inspectedCert.competencies.join(' · ')}
                  </p>
                </div>

                <div className="mt-5">
                  <p className="text-xs font-medium text-[#8D95A5]">Format / Duration</p>
                  <p className="mt-1.5 font-mono text-xs text-[#E5A93C] tabular-nums">
                    {inspectedCert.hoursOrScore}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  <a
                    href={inspectedCert.pdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 bg-[#E5A93C] px-4 py-2 text-xs font-semibold text-[#090B0E] transition-opacity hover:opacity-90"
                  >
                    <span>Open PDF</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={inspectedCert.pdfUrl}
                    download
                    className="inline-flex items-center gap-2 border border-[#1E2430] bg-[#090B0E] px-4 py-2 text-xs font-medium text-[#F4F6FB] transition-colors hover:border-[#E5A93C] hover:text-[#E5A93C]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Download PDF</span>
                  </a>
                </div>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-[#1E2430] pt-4">
                <button
                  type="button"
                  onClick={() => navigateModal(-1)}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-xs text-[#8D95A5] hover:text-[#F4F6FB]"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigateModal(1)}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-xs text-[#8D95A5] hover:text-[#F4F6FB]"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
