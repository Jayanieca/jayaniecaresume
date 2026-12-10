import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Pause,
  Play,
  Users,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';

interface RadialProjectWheelProps {
  onSelectProject: (project: ProjectItem) => void;
  selectedProjectId?: string | null;
}

const DWELL_DURATION_MS = 4400; // ~4.4s readable viewing window per project
const RESUME_GRACE_MS = 1200; // brief pause after manual drag/step before resuming dwell

const PARTICLES = [
  { left: '8%', top: '18%', size: 4, duration: '6.5s', delay: '0s', cyan: true },
  { left: '16%', top: '72%', size: 3, duration: '8.2s', delay: '1.1s', cyan: false },
  { left: '24%', top: '28%', size: 5, duration: '7.4s', delay: '0.5s', cyan: true },
  { left: '34%', top: '80%', size: 3, duration: '9.1s', delay: '2.0s', cyan: false },
  { left: '46%', top: '14%', size: 4, duration: '6.8s', delay: '0.8s', cyan: true },
  { left: '56%', top: '84%', size: 4, duration: '7.9s', delay: '1.6s', cyan: false },
  { left: '66%', top: '22%', size: 3, duration: '8.5s', delay: '0.3s', cyan: true },
  { left: '75%', top: '68%', size: 5, duration: '7.1s', delay: '1.9s', cyan: false },
  { left: '84%', top: '26%', size: 4, duration: '6.9s', delay: '1.2s', cyan: true },
  { left: '91%', top: '74%', size: 3, duration: '8.8s', delay: '0.7s', cyan: false },
];

function wrapDiff(idx: number, continuousAngle: number, total: number): number {
  return (((idx - continuousAngle) % total) + total * 1.5) % total - total * 0.5;
}

function wrapIndex(value: number, total: number): number {
  return ((Math.round(value) % total) + total) % total;
}

export function RadialProjectWheel({
  onSelectProject,
  selectedProjectId = null,
}: RadialProjectWheelProps) {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const stageViewportRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const outerRingRef = useRef<HTMLDivElement | null>(null);
  const innerRingRef = useRef<HTMLDivElement | null>(null);
  const floorReflectionRef = useRef<HTMLDivElement | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isExplicitPaused, setIsExplicitPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Single unified animation controller state (prevents scroll/drag/auto-play conflicts)
  const ctrlRef = useRef({
    angle: 0,
    velocity: 0,
    targetAngle: null as number | null,
    isDragging: false,
    dragMoved: false,
    dragStartX: 0,
    lastPointerX: 0,
    lastPointerTime: 0,
    dwellMs: 0,
    lastManualAt: -10000,
    isHoveredOrFocused: false,
    isInViewport: true,
    isTabVisible: true,
    isExplicitPaused: false,
    prefersReducedMotion: false,
    selectedProjectId: null as string | null,
    lastScrollY: typeof window !== 'undefined' ? window.scrollY : 0,
  });

  const total = PROJECTS.length;
  const activeProject = PROJECTS[activeIndex];
  const ambient = activeProject.accent;
  const isExpanding = Boolean(selectedProjectId);

  useEffect(() => {
    ctrlRef.current.isExplicitPaused = isExplicitPaused;
    if (!isExplicitPaused) {
      ctrlRef.current.dwellMs = 0;
    }
  }, [isExplicitPaused]);

  useEffect(() => {
    ctrlRef.current.selectedProjectId = selectedProjectId;
    if (!selectedProjectId) {
      ctrlRef.current.dwellMs = 0;
    }
  }, [selectedProjectId]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      setPrefersReducedMotion(mq.matches);
      ctrlRef.current.prefersReducedMotion = mq.matches;
    };
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const lastRenderRef = useRef({
    angle: Number.NaN,
    expandedId: null as string | null,
    vw: 0,
  });

  // Project all 10 cards onto a true 3D cylindrical drum & sync floor track rings
  const renderWheelGeometry = useCallback(
    (continuousAngle: number, expandedId: string | null, force = false) => {
      const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
      const last = lastRenderRef.current;
      if (
        !force &&
        Math.abs(continuousAngle - last.angle) < 0.0002 &&
        expandedId === last.expandedId &&
        vw === last.vw
      ) {
        return;
      }
      lastRenderRef.current = { angle: continuousAngle, expandedId, vw };

      const isMobile = vw < 640;
      const isTablet = vw >= 640 && vw < 1024;
      const reduced = ctrlRef.current.prefersReducedMotion;

      const radiusX = isMobile ? 205 : isTablet ? 345 : 465;
      const radiusZ = isMobile ? 185 : isTablet ? 290 : 380;
      const liftY = isMobile ? 12 : 24;
      const stepRad = (Math.PI * 2) / total;
      const stepDeg = 360 / total;

      cardRefs.current.forEach((el, idx) => {
        if (!el) return;
        const proj = PROJECTS[idx];
        const diff = wrapDiff(idx, continuousAngle, total);
        const theta = diff * stepRad;

        const sinT = Math.sin(theta);
        const cosT = Math.cos(theta);
        const depthFactor = (cosT + 1) * 0.5; // 1.0 directly in front, 0.0 directly behind

        const tx = sinT * radiusX;
        let tz = cosT * radiusZ - radiusZ * 0.46;
        const ty = -(1 - cosT) * liftY;
        const ry = -(diff * stepDeg) * 0.72;

        let scale = 0.56 + depthFactor * 0.48;
        let opacity = 0.22 + Math.pow(depthFactor, 1.18) * 0.78;
        const brightness = 0.44 + Math.pow(depthFactor, 1.45) * 0.61;
        const blur =
          isMobile || reduced
            ? 0
            : Math.max(0, (1 - depthFactor) * 3.1 - 0.32);

        // Smooth case-study launch expansion when a project is opened
        if (expandedId) {
          if (proj.id === expandedId) {
            scale = 1.2;
            tz += 150;
            opacity = 0.08;
          } else {
            scale *= 0.9;
            opacity = 0.04;
          }
        }

        el.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, ${tz.toFixed(1)}px) rotateY(${ry.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.filter =
          blur > 0.06
            ? `brightness(${brightness.toFixed(2)}) blur(${blur.toFixed(2)}px)`
            : `brightness(${brightness.toFixed(2)})`;
        el.style.zIndex = String(Math.round(depthFactor * 100));
        el.style.pointerEvents = !expandedId && depthFactor > 0.42 ? 'auto' : 'none';
      });

      const rotDeg = -(continuousAngle * stepDeg);
      if (outerRingRef.current) {
        outerRingRef.current.style.transform = `rotateX(77deg) rotateZ(${rotDeg.toFixed(2)}deg)`;
      }
      if (innerRingRef.current) {
        innerRingRef.current.style.transform = `rotateX(77deg) rotateZ(${(-rotDeg * 0.65).toFixed(2)}deg)`;
      }
      if (floorReflectionRef.current) {
        const focusFrac = Math.abs(continuousAngle - Math.round(continuousAngle));
        const glowScale = 1 - focusFrac * 0.14;
        floorReflectionRef.current.style.transform = `scale(${glowScale.toFixed(3)})`;
      }
    },
    [total]
  );

  // Immediately re-project when case study opens/closes
  useEffect(() => {
    renderWheelGeometry(ctrlRef.current.angle, selectedProjectId, true);
  }, [renderWheelGeometry, selectedProjectId]);

  // Pause when outside viewport + pause when browser tab is hidden
  useEffect(() => {
    const el = sectionRef.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      ctrlRef.current.isInViewport = rect.bottom > 80 && rect.top < vh - 80;
    }

    let observer: IntersectionObserver | null = null;
    if (el && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          ctrlRef.current.isInViewport = Boolean(entry?.isIntersecting);
        },
        { threshold: 0.1 }
      );
      observer.observe(el);
    }

    const onVisibilityChange = () => {
      ctrlRef.current.isTabVisible = document.visibilityState === 'visible';
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      observer?.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  // Compatible scroll-responsive subtle rotation feeding into the single animation controller
  useEffect(() => {
    const onScroll = () => {
      const c = ctrlRef.current;
      const curY = window.scrollY;
      const dy = curY - c.lastScrollY;
      c.lastScrollY = curY;

      if (
        !c.isInViewport ||
        c.isDragging ||
        c.isHoveredOrFocused ||
        c.isExplicitPaused ||
        c.prefersReducedMotion ||
        c.selectedProjectId ||
        c.targetAngle !== null
      ) {
        return;
      }

      if (Math.abs(dy) > 2) {
        c.velocity = Math.max(-1.4, Math.min(1.4, c.velocity + dy * 0.0022));
        c.dwellMs = 0;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Single unified requestAnimationFrame controller
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const rawDtMs = Math.max(0, now - lastTime);
      const dt = Math.min(0.05, Math.max(0.001, rawDtMs / 1000));
      lastTime = now;

      const c = ctrlRef.current;

      if (c.prefersReducedMotion) {
        if (c.targetAngle !== null) {
          c.angle = c.targetAngle;
          c.targetAngle = null;
        }
        c.velocity = 0;
      } else if (!c.isDragging) {
        if (c.targetAngle !== null) {
          // Smooth critically-damped arrival onto target project card
          const diff = c.targetAngle - c.angle;
          const ease = 1 - Math.exp(-7.5 * dt);
          c.angle += diff * ease;
          c.velocity = 0;
          if (Math.abs(diff) < 0.003) {
            c.angle = ((c.targetAngle % total) + total) % total;
            c.targetAngle = null;
            c.dwellMs = 0;
          }
        } else if (Math.abs(c.velocity) > 0.08) {
          // Natural rotational inertia coasting after drag/swipe/scroll impulse
          c.angle += c.velocity * dt;
          c.velocity *= Math.exp(-4.6 * dt);
          if (Math.abs(c.velocity) <= 0.08) {
            c.targetAngle = Math.round(c.angle + c.velocity * 0.16);
            c.velocity = 0;
          }
        } else {
          // Gently lock onto nearest card if slight fractional drift exists
          const nearest = Math.round(c.angle);
          if (Math.abs(nearest - c.angle) > 0.002) {
            c.angle += (nearest - c.angle) * (1 - Math.exp(-9 * dt));
          } else {
            c.angle = nearest;
          }

          // Auto-rotation dwell timer (~4.4s readable pause before rotating forward seamlessly)
          const canAutoAdvance =
            !c.isExplicitPaused &&
            !c.isHoveredOrFocused &&
            c.isInViewport &&
            c.isTabVisible &&
            !c.selectedProjectId &&
            now - c.lastManualAt > RESUME_GRACE_MS;

          if (canAutoAdvance) {
            c.dwellMs += Math.min(400, rawDtMs);
            if (c.dwellMs >= DWELL_DURATION_MS) {
              c.dwellMs = 0;
              c.targetAngle = Math.round(c.angle) + 1;
            }
          }
        }
      }

      renderWheelGeometry(c.angle, c.selectedProjectId);

      const nextActive = wrapIndex(c.angle, total);
      setActiveIndex((prev) => (prev === nextActive ? prev : nextActive));

      rafId = requestAnimationFrame(tick);
    };

    renderWheelGeometry(ctrlRef.current.angle, ctrlRef.current.selectedProjectId, true);
    rafId = requestAnimationFrame(tick);

    const onResize = () => {
      renderWheelGeometry(ctrlRef.current.angle, ctrlRef.current.selectedProjectId, true);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, [renderWheelGeometry, total]);

  // Unified step/jump helper using shortest cylindrical arc
  const stepToIndex = useCallback(
    (targetIdx: number) => {
      const c = ctrlRef.current;
      const clampedTarget = ((targetIdx % total) + total) % total;
      const baseRound = Math.round(c.angle);
      const currentWrapped = ((baseRound % total) + total) % total;
      let delta = clampedTarget - currentWrapped;
      if (delta > total / 2) delta -= total;
      if (delta < -total / 2) delta += total;

      c.velocity = 0;
      c.dwellMs = 0;
      c.lastManualAt = performance.now();
      c.targetAngle = baseRound + delta;
    },
    [total]
  );

  const stepRelative = useCallback((delta: number) => {
    const c = ctrlRef.current;
    const base = c.targetAngle !== null ? c.targetAngle : Math.round(c.angle);
    c.velocity = 0;
    c.dwellMs = 0;
    c.lastManualAt = performance.now();
    c.targetAngle = base + delta;
  }, []);

  // Keyboard ArrowLeft / ArrowRight navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (selectedProjectId || document.querySelector('[role="dialog"]')) return;
      if (!ctrlRef.current.isInViewport) return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepRelative(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepRelative(-1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProjectId, stepRelative]);

  // Unified Pointer Drag & Touch Swipe with velocity capture for inertia
  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;

    const c = ctrlRef.current;
    c.isDragging = true;
    c.dragMoved = false;
    c.dragStartX = e.clientX;
    c.lastPointerX = e.clientX;
    c.lastPointerTime = performance.now();
    c.targetAngle = null;
    c.velocity = 0;
    c.dwellMs = 0;
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const c = ctrlRef.current;
    if (!c.isDragging) return;

    const now = performance.now();
    const dx = e.clientX - c.lastPointerX;
    const dt = Math.max(8, now - c.lastPointerTime) / 1000;

    if (!c.dragMoved && Math.abs(e.clientX - c.dragStartX) > 6) {
      c.dragMoved = true;
      try {
        if (!e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.setPointerCapture(e.pointerId);
        }
      } catch {
        // Ignore synthetic events without pointer capture
      }
    }

    if (!c.dragMoved) return;

    const pxPerStep = window.innerWidth < 640 ? 155 : 220;
    const angleDelta = -dx / pxPerStep;
    c.angle += angleDelta;
    c.velocity = Math.max(-9, Math.min(9, angleDelta / dt));
    c.lastPointerX = e.clientX;
    c.lastPointerTime = now;
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const c = ctrlRef.current;
    if (!c.isDragging) return;
    c.isDragging = false;
    c.lastManualAt = performance.now();
    c.dwellMs = 0;

    if (c.dragMoved && Math.abs(c.velocity) < 0.35) {
      c.targetAngle = Math.round(c.angle);
      c.velocity = 0;
    }

    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore release errors
    }
  };

  const formattedNum = String(activeIndex + 1).padStart(2, '0');

  return (
    <div
      ref={sectionRef}
      aria-label="Engineering Project Reactor 3D Cylindrical Exhibition"
      className="relative py-10 md:py-16 overflow-hidden"
    >
      {/* Dynamic Project-Reactive Ambient Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-all duration-700"
        style={{
          background: `
            radial-gradient(680px circle at 50% 42%, ${ambient.primaryGlow}, transparent 68%),
            radial-gradient(500px circle at 25% 65%, ${ambient.secondaryGlow}, transparent 72%)
          `,
        }}
      />

      {/* Subtle Floating Particles (reduced count, omitted cleanly on reduced-motion) */}
      {!prefersReducedMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {PARTICLES.map((p, idx) => (
            <span
              key={idx}
              className={`wheel-particle absolute rounded-full ${
                p.cyan
                  ? 'bg-cyan-500/65 dark:bg-[#00E5FF]/70'
                  : 'bg-violet-500/65 dark:bg-[#8B5CF6]/70'
              }`}
              style={
                {
                  left: p.left,
                  top: p.top,
                  width: `${p.size}px`,
                  height: `${p.size}px`,
                  '--particle-duration': p.duration,
                  '--particle-delay': p.delay,
                } as CSSProperties
              }
            />
          ))}
        </div>
      )}

      {/* Section Header */}
      <div className="relative z-20 max-w-[1200px] mx-auto px-6 mb-4 md:mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[20px] font-mono tracking-wider text-cyan-700 dark:text-[#00E5FF] mb-1">
            02. Engineering Project Reactor · 3D Cylindrical Exhibition
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-[#EAF2FF] [text-wrap:balance]">
            Drag, scroll, or step through ten engineering builds.
          </h2>
        </div>

        <span
          style={{ color: ambient.hex }}
          className="text-xs font-mono tabular-nums font-semibold"
        >
          {formattedNum} / {total}
        </span>
      </div>

      {/* 3D Cylindrical Exhibition Drum + Glowing Floor Rings & Reflections */}
      <div
        ref={stageViewportRef}
        onPointerDown={handleStagePointerDown}
        onPointerMove={handleStagePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onDragStart={(e) => e.preventDefault()}
        className={`relative z-20 w-full h-[350px] sm:h-[400px] lg:h-[440px] flex items-center justify-center touch-pan-y select-none cursor-grab active:cursor-grabbing transition-[filter] duration-300 ${
          isExpanding ? 'blur-[3px]' : ''
        }`}
        style={{ perspective: '1350px' }}
      >
        {/* Glowing Circular Pathways Beneath the Wheel */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-[-40px] sm:bottom-[-55px] h-[280px] flex items-center justify-center"
          style={{ perspective: '1100px' }}
        >
          <div
            ref={outerRingRef}
            className="w-[380px] h-[380px] sm:w-[680px] sm:h-[680px] lg:w-[820px] lg:h-[820px] rounded-full border border-dashed transition-colors duration-700"
            style={{
              borderColor: ambient.ring,
              boxShadow: `0 0 65px -12px ${ambient.primaryGlow}, inset 0 0 42px -18px ${ambient.secondaryGlow}`,
            }}
          />
          <div
            ref={innerRingRef}
            className="absolute w-[270px] h-[270px] sm:w-[490px] sm:h-[490px] lg:w-[590px] lg:h-[590px] rounded-full border transition-colors duration-700"
            style={{
              borderColor: 'rgba(139, 92, 246, 0.24)',
            }}
          />
          {/* Subtle Floor Reflection & Foreground Contact Shadow */}
          <div
            ref={floorReflectionRef}
            className="absolute bottom-[68px] w-[260px] sm:w-[390px] h-[44px] rounded-full blur-xl transition-colors duration-700 opacity-75"
            style={{
              background: `radial-gradient(ellipse at center, ${ambient.primaryGlow} 0%, rgba(0, 0, 0, 0.32) 55%, transparent 80%)`,
            }}
          />
        </div>

        {/* True Cylindrical 3D Track Stage */}
        <div
          onMouseEnter={() => {
            ctrlRef.current.isHoveredOrFocused = true;
          }}
          onMouseLeave={() => {
            ctrlRef.current.isHoveredOrFocused = false;
          }}
          onFocusCapture={() => {
            ctrlRef.current.isHoveredOrFocused = true;
          }}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              ctrlRef.current.isHoveredOrFocused = false;
            }
          }}
          className="relative w-full max-w-[1120px] h-[290px] sm:h-[340px] lg:h-[375px] flex items-center justify-center"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {PROJECTS.map((project, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={project.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                onClick={() => {
                  if (ctrlRef.current.dragMoved) return;
                  if (isActive) {
                    onSelectProject(project);
                  } else {
                    stepToIndex(idx);
                  }
                }}
                role="button"
                tabIndex={isActive ? 0 : -1}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    if (isActive) onSelectProject(project);
                    else stepToIndex(idx);
                  }
                }}
                aria-label={`${
                  isActive ? 'Open case study for' : 'Focus'
                } project ${String(idx + 1).padStart(2, '0')}: ${project.title}`}
                style={{
                  boxShadow: isActive
                    ? `0 28px 60px -16px ${project.accent.primaryGlow}, 0 22px 34px -18px rgba(0, 0, 0, 0.55)`
                    : '0 18px 36px -18px rgba(0, 0, 0, 0.45)',
                }}
                className={`group absolute w-[256px] sm:w-[310px] lg:w-[360px] rounded-2xl p-3 sm:p-3.5 lg:p-4 cursor-pointer select-none will-change-transform transition-shadow duration-300 ${
                  isActive
                    ? 'electric-active-border bg-white dark:bg-[#131B29]'
                    : 'border border-slate-200/90 dark:border-white/10 bg-white/92 dark:bg-[#0F1726]/92 hover:border-cyan-500/45 dark:hover:border-[#00E5FF]/45'
                }`}
              >
                <ProjectVisual project={project} compact />

                <div className="mt-3 flex items-center justify-between gap-2 text-[11px] font-mono">
                  <span style={{ color: project.accent.hex }} className="font-semibold">
                    {String(idx + 1).padStart(2, '0')} / {total}
                  </span>
                  <span className="text-slate-500 dark:text-slate-400 truncate">
                    {project.category}
                  </span>
                </div>

                <div className="mt-1 flex items-center justify-between gap-2">
                  <h3 className="text-sm sm:text-base font-semibold tracking-tight text-slate-900 dark:text-[#EAF2FF] truncate">
                    {project.title}
                  </h3>
                  {isActive && (
                    <ArrowUpRight className="w-4 h-4 shrink-0 text-slate-400 group-hover:text-cyan-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Active Project Telemetry & Discreet Prev / Play-Pause / Next Controls (Zero Numbered Row or Dots) */}
      <div className="relative z-20 max-w-[1200px] mx-auto px-6 mt-4">
        <div
          onMouseEnter={() => {
            ctrlRef.current.isHoveredOrFocused = true;
          }}
          onMouseLeave={() => {
            ctrlRef.current.isHoveredOrFocused = false;
          }}
          onFocusCapture={(e) => {
            if (
              e.target instanceof HTMLElement &&
              e.target.matches(':focus-visible')
            ) {
              ctrlRef.current.isHoveredOrFocused = true;
            }
          }}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              ctrlRef.current.isHoveredOrFocused = false;
            }
          }}
          className="rounded-2xl border border-slate-200/90 dark:border-white/12 bg-white/92 dark:bg-[#131B29]/92 backdrop-blur-md px-5 sm:px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-6"
        >
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono mb-1">
              <span style={{ color: ambient.hex }} className="font-semibold">
                Project {formattedNum} / {total}
              </span>
              <span aria-hidden="true" className="text-slate-400">
                ·
              </span>
              <span className="text-slate-500 dark:text-slate-400">
                {activeProject.category}
              </span>
              <span aria-hidden="true" className="text-slate-400">
                ·
              </span>
              <span className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-300">
                {activeProject.status === 'In Progress' ? (
                  <Clock className="w-3 h-3 text-amber-500" />
                ) : activeProject.status === 'Group Project' ? (
                  <Users className="w-3 h-3 text-violet-400" />
                ) : (
                  <CheckCircle2 className="w-3 h-3 text-cyan-500" />
                )}
                <span>{activeProject.status}</span>
              </span>
            </div>

            <h3 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-[#EAF2FF] truncate">
              {activeProject.title}
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 line-clamp-2 sm:line-clamp-1">
              {activeProject.shortSummary}
            </p>
            <p className="mt-1.5 text-xs font-mono text-slate-500 dark:text-slate-400 truncate">
              {activeProject.techStack.join(' · ')}
            </p>
          </div>

          {/* Discreet Previous / Play-Pause / Next + Explore Project */}
          <div className="flex items-center justify-between md:justify-end gap-2.5 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-slate-200/75 dark:border-white/10">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => stepRelative(-1)}
                aria-label="Previous project"
                className="w-10 h-10 rounded-xl border border-slate-200 dark:border-white/12 bg-slate-50 dark:bg-[#0B111E] flex items-center justify-center text-slate-700 dark:text-slate-200 hover:border-cyan-500/50 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setIsExplicitPaused((prev) => !prev)}
                aria-label={
                  isExplicitPaused ? 'Resume automatic rotation' : 'Pause automatic rotation'
                }
                aria-pressed={isExplicitPaused}
                className="w-10 h-10 rounded-xl border border-slate-200 dark:border-white/12 bg-slate-50 dark:bg-[#0B111E] flex items-center justify-center text-slate-700 dark:text-slate-200 hover:border-cyan-500/50 transition-colors cursor-pointer"
              >
                {isExplicitPaused ? (
                  <Play className="w-3.5 h-3.5 text-cyan-600 dark:text-[#00E5FF]" />
                ) : (
                  <Pause className="w-3.5 h-3.5" />
                )}
              </button>

              <button
                type="button"
                onClick={() => stepRelative(1)}
                aria-label="Next project"
                className="w-10 h-10 rounded-xl border border-slate-200 dark:border-white/12 bg-slate-50 dark:bg-[#0B111E] flex items-center justify-center text-slate-700 dark:text-slate-200 hover:border-cyan-500/50 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => onSelectProject(activeProject)}
              style={{
                boxShadow: `0 10px 26px -10px ${ambient.primaryGlow}`,
              }}
              className="group/explore inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium bg-slate-900 text-white dark:bg-[#00E5FF] dark:text-[#080B12] hover:opacity-95 hover:-translate-y-0.5 transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explore Project</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover/explore:translate-x-0.5 group-hover/explore:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
