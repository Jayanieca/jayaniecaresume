
import { useState, useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Cpu, Sparkles } from 'lucide-react';

import {
  GlowingSectionIndex,
  MaskRevealText,
  ScrollParallaxHeadline,
  StaggeredTypography,
  TiltCard,
} from './MotionPrimitives';

interface TechCategory {
  id: string;
  title: string;
  shortTitle: string;
  domain: string;
  items: string[];
  accent: {
    hex: string;
    glow: string;
    border: string;
  };
}

const TECH_CATEGORIES: TechCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    shortTitle: 'Programming',
    domain: 'Core Languages',
    items: ['Python', 'C', 'C++', 'Java', 'Kotlin'],
    accent: {
      hex: '#00E5FF',
      glow: 'rgba(0, 229, 255, 0.25)',
      border: 'rgba(0, 229, 255, 0.45)',
    },
  },
  {
    id: 'web-android',
    title: 'Web & Android',
    shortTitle: 'Web & Android',
    domain: 'Application Interfaces',
    items: [
      'HTML',
      'CSS',
      'JavaScript',
      'Jetpack Compose',
      'Room Database',
    ],
    accent: {
      hex: '#14B8A6',
      glow: 'rgba(20, 184, 166, 0.25)',
      border: 'rgba(20, 184, 166, 0.45)',
    },
  },
  {
    id: 'electronics',
    title: 'Electronics & Embedded Systems',
    shortTitle: 'Embedded Systems',
    domain: 'Silicon & Hardware',
    items: ['Arduino IDE', 'ESP32', 'Raspberry Pi', 'KiCad'],
    accent: {
      hex: '#10B981',
      glow: 'rgba(16, 185, 129, 0.25)',
      border: 'rgba(16, 185, 129, 0.45)',
    },
  },
  {
    id: 'ai-cv',
    title: 'AI, ML & Computer Vision',
    shortTitle: 'AI & CV',
    domain: 'Intelligence & Quantum',
    items: ['Machine Learning', 'Qiskit', 'MediaPipe', 'OpenCV'],
    accent: {
      hex: '#38BDF8',
      glow: 'rgba(56, 189, 248, 0.25)',
      border: 'rgba(56, 189, 248, 0.45)',
    },
  },
  {
    id: 'backend-db',
    title: 'Backend & Databases',
    shortTitle: 'Backend & DB',
    domain: 'Data & APIs',
    items: ['FastAPI', 'PostgreSQL', 'TimescaleDB'],
    accent: {
      hex: '#6366F1',
      glow: 'rgba(99, 102, 241, 0.25)',
      border: 'rgba(99, 102, 241, 0.45)',
    },
  },
  {
    id: 'tools',
    title: 'Engineering Tools',
    shortTitle: 'Tools',
    domain: 'Simulation & DevOps',
    items: [
      'MATLAB',
      'LTspice',
      'ModelSim',
      'Xilinx Vivado',
      'Git',
      'GitHub',
      'Linux',
      'Docker',
    ],
    accent: {
      hex: '#F59E0B',
      glow: 'rgba(245, 158, 11, 0.25)',
      border: 'rgba(245, 158, 11, 0.45)',
    },
  },
];

export function SkillsSection() {
  const prefersReducedMotion = useReducedMotion();

  const [hoveredCatId, setHoveredCatId] = useState<string | null>(
    null
  );

  const [selectedCatId, setSelectedCatId] =
    useState<string>('programming');

  const [rotationAngle, setRotationAngle] = useState<number>(0);

  const [isWheelHovered, setIsWheelHovered] =
    useState<boolean>(false);

  const [isCompactViewport, setIsCompactViewport] =
    useState<boolean>(
      () => typeof window !== 'undefined' && window.innerWidth < 640
    );

  const isDraggingRef = useRef(false);
  const startAngleRef = useRef(0);

  useEffect(() => {
    const syncViewport = () => {
      setIsCompactViewport(window.innerWidth < 640);
    };
    syncViewport();
    window.addEventListener('resize', syncViewport);
    return () => window.removeEventListener('resize', syncViewport);
  }, []);

  // Use hovered category if active,
  // otherwise use the selected category.
  const activeCatId = hoveredCatId || selectedCatId;

  const activeCategory =
    TECH_CATEGORIES.find((c) => c.id === activeCatId) ||
    TECH_CATEGORIES[0];

  // Continuous rotating wheel animation.
  // Pauses while hovered or dragged.
  useEffect(() => {
    if (
      prefersReducedMotion ||
      isWheelHovered ||
      isDraggingRef.current
    ) {
      return;
    }

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      if (!isWheelHovered && !isDraggingRef.current) {
        setRotationAngle((prev) => (prev + dt * 6) % 360);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(rafId);
  }, [prefersReducedMotion, isWheelHovered]);

  // Start dragging the technology wheel.
  const handlePointerDown = (
    e: React.PointerEvent<HTMLDivElement>
  ) => {
    isDraggingRef.current = true;

    const rect = e.currentTarget.getBoundingClientRect();

    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    startAngleRef.current =
      Math.atan2(e.clientY - cy, e.clientX - cx) *
        (180 / Math.PI) -
      rotationAngle;

    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {}
  };

  // Rotate the wheel while dragging.
  const handlePointerMove = (
    e: React.PointerEvent<HTMLDivElement>
  ) => {
    if (!isDraggingRef.current) return;

    const rect = e.currentTarget.getBoundingClientRect();

    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    const angle =
      Math.atan2(e.clientY - cy, e.clientX - cx) *
      (180 / Math.PI);

    setRotationAngle(angle - startAngleRef.current);
  };

  // Stop dragging the wheel.
  const handlePointerUp = (
    e: React.PointerEvent<HTMLDivElement>
  ) => {
    isDraggingRef.current = false;

    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {}
  };

  return (
    <section
      id="skills"
      className="py-20 md:py-24 overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto px-6">

        {/* Section heading */}
        <div className="mb-12">
          <StaggeredTypography className="max-w-2xl">

            <GlowingSectionIndex
              number="03"
              label="TECHNICAL CAPABILITIES"
            />

            <ScrollParallaxHeadline shiftX={14}>
              <MaskRevealText delay={0.05}>

                <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 dark:text-[#EAF2FF] [text-wrap:balance]">
                  Toolchains spanning silicon simulation,
                  firmware, and AI systems.
                </h2>

              </MaskRevealText>
            </ScrollParallaxHeadline>

          </StaggeredTypography>
        </div>

        {/* Centralized Rotating Technology Wheel */}
        <TiltCard
          disableTilt
          className="gradient-border-card rounded-3xl border border-slate-200 dark:border-white/10 bg-white/92 dark:bg-[#131B29]/92 p-3.5 sm:p-6 md:p-10 backdrop-blur-xl relative overflow-hidden"
        >

          {/* Ambient lighting backing */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-all duration-700 opacity-60"
            style={{
              background: `radial-gradient(
                650px circle at 50% 50%,
                ${activeCategory.accent.glow},
                transparent 70%
              )`,
            }}
          />

          {/* Main responsive grid */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

            {/* Left: Rotating Circular Wheel */}
            <div className="lg:col-span-6 flex flex-col items-center justify-center py-4 sm:py-6">

              <div
                onMouseEnter={() =>
                  setIsWheelHovered(true)
                }
                onMouseLeave={() => {
                  setIsWheelHovered(false);
                  setHoveredCatId(null);
                }}
                onFocusCapture={() =>
                  setIsWheelHovered(true)
                }
                onBlurCapture={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                    setIsWheelHovered(false);
                    setHoveredCatId(null);
                  }
                }}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className="relative w-full max-w-[320px] sm:max-w-[476px] h-[285px] sm:h-[420px] flex items-center justify-center select-none cursor-grab active:cursor-grabbing"
              >

                {/* Central Stationary Engineering Core */}
                <div
                  style={{
                    borderColor:
                      activeCategory.accent.border,
                    boxShadow: `0 0 40px -6px ${activeCategory.accent.glow}`,
                  }}
                  className="z-20 w-[68px] h-[68px] sm:w-28 sm:h-28 rounded-full border-2 bg-white/95 dark:bg-[#080B12]/95 backdrop-blur-md flex flex-col items-center justify-center text-center p-1.5 sm:p-2.5 text-slate-900 dark:text-[#EAF2FF] transition-all duration-500 shadow-2xl pointer-events-none"
                >

                  <Cpu
                    className="w-3.5 h-3.5 sm:w-5 sm:h-5 mb-0.5 sm:mb-1"
                    style={{
                      color: activeCategory.accent.hex,
                    }}
                  />

                  <span className="text-[7px] sm:text-[9px] font-mono tracking-widest text-slate-500 dark:text-slate-400">
                    CORE
                  </span>

                  <span className="text-[9px] sm:text-[11px] font-bold truncate max-w-full">
                    {activeCategory.shortTitle}
                  </span>

                </div>

                {/* Circular Orbit Ring */}
                <div
                  aria-hidden="true"
                  className="absolute w-[192px] h-[192px] sm:w-[316px] sm:h-[316px] rounded-full border border-dashed border-slate-300 dark:border-white/15 pointer-events-none"
                />

                {/* Rotating Technology Group Nodes */}
                {TECH_CATEGORIES.map((cat, i) => {
                  const total = TECH_CATEGORIES.length;

                  const baseAngle = (i / total) * 360;

                  const currentAngle =
                    (baseAngle + rotationAngle) % 360;

                  const radius = isCompactViewport ? 96 : 158;

                  const rad =
                    (currentAngle * Math.PI) / 180;

                  const x = Math.cos(rad) * radius;
                  const y = Math.sin(rad) * radius;

                  const isHovered =
                    hoveredCatId === cat.id;

                  const isSelected =
                    selectedCatId === cat.id &&
                    !hoveredCatId;

                  return (
                    <motion.button
                      key={cat.id}
                      type="button"
                      aria-pressed={selectedCatId === cat.id}
                      onMouseEnter={() =>
                        setHoveredCatId(cat.id)
                      }
                      onFocus={() =>
                        setHoveredCatId(cat.id)
                      }
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedCatId(cat.id);
                      }}
                      style={{
                        transform: `translate(${x}px, ${y}px) translate(-50%, -50%)`,
                        borderColor:
                          isHovered || isSelected
                            ? cat.accent.hex
                            : undefined,
                        boxShadow:
                          isHovered || isSelected
                            ? `0 0 24px -4px ${cat.accent.glow}`
                            : undefined,
                      }}
                      className={`absolute top-1/2 left-1/2 z-30 px-1.5 py-1 sm:px-3 sm:py-1.5 rounded-xl text-[9.5px] sm:text-xs font-mono font-medium max-w-[88px] sm:max-w-[138px] text-center whitespace-normal leading-tight border transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-cyan-500 ${
                        isHovered || isSelected
                          ? 'bg-slate-900 text-white dark:bg-[#00E5FF] dark:text-[#080B12] shadow-xl scale-105'
                          : 'bg-white/90 dark:bg-[#0B111E]/90 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-white/12 hover:border-cyan-500/50'
                      }`}
                    >

                      <span className="flex items-center justify-center gap-1.5 sm:gap-2 pointer-events-none">

                        <span
                          className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full shrink-0"
                          style={{
                            backgroundColor:
                              cat.accent.hex,
                          }}
                        />

                        <span>
                          {isCompactViewport ? cat.shortTitle : cat.title}
                        </span>

                      </span>

                    </motion.button>
                  );
                })}

              </div>
            </div>

            {/* Right: Integrated Technology Information Panel */}
            <div className="lg:col-span-6 flex flex-col justify-center">

              <motion.div
                key={activeCategory.id}
                initial={
                  prefersReducedMotion
                    ? false
                    : {
                        opacity: 0,
                        y: 12,
                        scale: 0.98,
                      }
                }
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }}
                transition={{
                  duration: 0.28,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{
                  borderColor:
                    activeCategory.accent.border,
                  boxShadow: `0 20px 50px -15px ${activeCategory.accent.glow}`,
                }}
                className="rounded-2xl border bg-white dark:bg-[#0D1320] p-6 sm:p-8 relative overflow-hidden"
              >

                {/* Category header */}
                <div className="flex items-center justify-between gap-3 mb-4">

                  <div className="flex items-center gap-2">

                    <Sparkles
                      className="w-4 h-4"
                      style={{
                        color:
                          activeCategory.accent.hex,
                      }}
                    />

                    <span className="text-xs font-mono tracking-wider text-slate-500 dark:text-slate-400">
                      {activeCategory.domain}
                    </span>

                  </div>

                  <span
                    style={{
                      color: activeCategory.accent.hex,
                    }}
                    className="text-xs font-mono font-semibold"
                  >
                    {activeCategory.items.length} Tech Nodes
                  </span>

                </div>

                {/* Selected category title */}
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-[#EAF2FF] mb-3 [text-wrap:balance]">
                  {activeCategory.title}
                </h3>

                {/* Interaction instructions */}
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                  Hover over the wheel to pause rotation and
                  preview category skills instantly in this
                  side panel.
                </p>

                {/* Technology tags */}
                <div className="flex flex-wrap gap-2.5 pt-3 border-t border-slate-200 dark:border-white/10">

                  {activeCategory.items.map(
                    (tech, itemIdx) => (
                      <motion.span
                        key={tech}
                        initial={
                          prefersReducedMotion
                            ? false
                            : {
                                opacity: 0,
                                y: 8,
                              }
                        }
                        animate={{
                          opacity: 1,
                          y: 0,
                        }}
                        transition={{
                          duration: 0.2,
                          delay: itemIdx * 0.03,
                        }}
                        style={{
                          borderColor:
                            activeCategory.accent.border,
                          boxShadow: `0 0 16px -6px ${activeCategory.accent.glow}`,
                        }}
                        className="px-3.5 py-2 rounded-xl text-xs font-mono bg-slate-50 dark:bg-[#131B29] border text-slate-900 dark:text-[#EAF2FF] font-medium"
                      >
                        {tech}
                      </motion.span>
                    )
                  )}

                </div>

              </motion.div>

            </div>

          </div>
          {/* Correctly closes the main responsive grid */}

        </TiltCard>

      </div>
    </section>
  );
}
