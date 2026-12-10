import { useEffect, useRef, useState, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface WaypointNode {
  id: string;
  label: string;
  y: number;
  sideOffset: number;
  branchEndX: number;
}

interface ScrollTracingBeamProps {
  containerRef: RefObject<HTMLElement | null>;
  onSectionChange?: (idx: number) => void;
}

const WAYPOINT_SELECTORS = [
  { id: 'hero', selector: '#top', label: '00' },
  { id: 'about', selector: '#about', label: '01' },
  { id: 'projects', selector: '#projects', label: '02' },
  { id: 'skills', selector: '#skills', label: '03' },
  { id: 'education', selector: '#education', label: '04' },
  { id: 'contact', selector: '#contact', label: '05' },
];

export function ScrollTracingBeam({ containerRef, onSectionChange }: ScrollTracingBeamProps) {
  const beamPathRef = useRef<SVGPathElement | null>(null);
  const beamHaloRef = useRef<SVGPathElement | null>(null);
  const geminiStrandRef = useRef<SVGPathElement | null>(null);
  const pulseDotRef = useRef<SVGGElement | null>(null);
  const ambientCyanRef = useRef<HTMLDivElement | null>(null);
  const ambientVioletRef = useRef<HTMLDivElement | null>(null);
  const parallaxGridRef = useRef<HTMLDivElement | null>(null);

  const [height, setHeight] = useState(2800);
  const [waypoints, setWaypoints] = useState<WaypointNode[]>([]);
  const [activeWaypointIdx, setActiveWaypointIdx] = useState(0);
  const activeWaypointRef = useRef(0);
  const onSectionChangeRef = useRef(onSectionChange);

  useEffect(() => {
    onSectionChangeRef.current = onSectionChange;
  }, [onSectionChange]);

  // Measure container height and exact Y positions for every section waypoint
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    let refreshTimer: number | undefined;

    const measure = () => {
      const totalH = Math.max(1200, container.scrollHeight);
      setHeight(totalH);

      const containerTop = container.getBoundingClientRect().top + window.scrollY;
      const measured: WaypointNode[] = [];

      WAYPOINT_SELECTORS.forEach((wp, idx) => {
        const el = document.querySelector(wp.selector) as HTMLElement | null;
        if (!el) return;
        const y = Math.max(48, el.getBoundingClientRect().top + window.scrollY - containerTop + 44);
        const sideOffset = idx % 2 === 0 ? 18 : 34;
        measured.push({
          id: wp.id,
          label: wp.label,
          y: Math.min(totalH - 60, y),
          sideOffset,
          branchEndX: sideOffset + (idx % 2 === 0 ? 34 : 24),
        });
      });

      setWaypoints(measured);
    };

    measure();
    const ro = new ResizeObserver(() => {
      measure();
      window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 120);
    });
    ro.observe(container);
    window.addEventListener('resize', measure);

    return () => {
      window.clearTimeout(refreshTimer);
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [containerRef]);

  // Build continuous PCB-inspired SVG conduit with 45-degree chamfered bends at each section
  const buildCircuitPath = (totalH: number, nodes: WaypointNode[], strandOffset = 0) => {
    const baseX = 20 + strandOffset;
    if (nodes.length === 0) {
      return `M ${baseX} 0 L ${baseX} ${totalH}`;
    }

    let d = `M ${baseX} 16`;
    let currentX = baseX;

    nodes.forEach((node) => {
      const targetX = node.sideOffset + strandOffset;
      const bendStart = Math.max(24, node.y - 44);
      const bendEnd = Math.min(totalH - 24, node.y + 44);

      d += ` L ${currentX} ${bendStart - 16}`;
      d += ` L ${targetX} ${bendStart}`;
      d += ` L ${targetX} ${node.y}`;
      d += ` L ${targetX} ${bendEnd - 16}`;
      d += ` L ${baseX} ${bendEnd}`;
      currentX = baseX;
    });

    d += ` L ${baseX} ${totalH - 24}`;
    return d;
  };

  const mainPathD = buildCircuitPath(height, waypoints, 0);
  const geminiPathD = buildCircuitPath(height, waypoints, 5.5);

  // GSAP ScrollTrigger orchestration for tracing beam, halo, Gemini filament, pulse head, and background parallax
  useEffect(() => {
    const container = containerRef.current;
    const beamPath = beamPathRef.current;
    const haloPath = beamHaloRef.current;
    const geminiStrand = geminiStrandRef.current;
    const pulseDot = pulseDotRef.current;
    if (!container || !beamPath) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const totalLength = beamPath.getTotalLength();
    const geminiLength = geminiStrand ? geminiStrand.getTotalLength() : 0;

    beamPath.style.strokeDasharray = `${totalLength}`;
    if (haloPath) haloPath.style.strokeDasharray = `${totalLength}`;
    if (geminiStrand) geminiStrand.style.strokeDasharray = `${geminiLength}`;

    if (prefersReducedMotion) {
      beamPath.style.strokeDashoffset = '0';
      if (haloPath) haloPath.style.strokeDashoffset = '0';
      if (geminiStrand) geminiStrand.style.strokeDashoffset = '0';
      return;
    }

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      beamPath.style.strokeDashoffset = `${totalLength}`;
      if (haloPath) haloPath.style.strokeDashoffset = `${totalLength}`;
      if (geminiStrand) geminiStrand.style.strokeDashoffset = `${geminiLength}`;

      const st = ScrollTrigger.create({
        trigger: container,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.3,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress;
          const drawn = totalLength * p;
          const offsetVal = `${Math.max(0, totalLength - drawn)}`;

          beamPath.style.strokeDashoffset = offsetVal;
          if (haloPath) haloPath.style.strokeDashoffset = offsetVal;

          if (geminiStrand) {
            const geminiP = Math.min(1, p * 1.04);
            geminiStrand.style.strokeDashoffset = `${Math.max(0, geminiLength * (1 - geminiP))}`;
          }

          if (pulseDot) {
            const pt = beamPath.getPointAtLength(Math.min(totalLength, Math.max(0, drawn)));
            pulseDot.setAttribute('transform', `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`);
          }

          // Update active waypoint index without triggering redundant parent updates
          const currentY = p * height;
          let activeIdx = 0;
          waypoints.forEach((wp, i) => {
            if (currentY + 180 >= wp.y) activeIdx = i;
          });
          if (activeWaypointRef.current !== activeIdx) {
            activeWaypointRef.current = activeIdx;
            setActiveWaypointIdx(activeIdx);
            onSectionChangeRef.current?.(activeIdx);
          }

          // Scroll-linked ambient background lighting & layered parallax grid drift
          if (ambientCyanRef.current) {
            const cx = 16 + Math.sin(p * Math.PI * 2) * 16;
            const cy = 18 + p * 58;
            ambientCyanRef.current.style.transform = `translate3d(${cx}vw, ${cy}vh, 0)`;
          }
          if (ambientVioletRef.current) {
            const vx = 70 - Math.cos(p * Math.PI * 1.6) * 18;
            const vy = 68 - p * 44;
            ambientVioletRef.current.style.transform = `translate3d(${vx}vw, ${vy}vh, 0)`;
          }
          if (parallaxGridRef.current) {
            parallaxGridRef.current.style.transform = `translate3d(0, ${(-p * 124).toFixed(1)}px, 0)`;
          }
        },
      });

      return () => {
        st.kill();
      };
    });

    return () => {
      mm.revert();
    };
  }, [containerRef, height, mainPathD, waypoints]);

  return (
    <>
      {/* Scroll-linked ambient lighting & subtle parallax technical grid */}
      <div
        aria-hidden="true"
        className="no-print pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div
          ref={parallaxGridRef}
          className="hidden md:block absolute -inset-y-36 inset-x-0 lab-grid-bg opacity-55 dark:opacity-75 will-change-transform"
        />
        <div
          ref={ambientCyanRef}
          className="hidden md:block absolute top-0 left-0 w-[560px] h-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full will-change-transform transition-opacity duration-500"
          style={{
            background:
              'radial-gradient(circle, rgba(0, 229, 255, 0.095) 0%, rgba(2, 132, 199, 0.035) 45%, transparent 72%)',
          }}
        />
        <div
          ref={ambientVioletRef}
          className="hidden md:block absolute top-0 left-0 w-[540px] h-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full will-change-transform transition-opacity duration-500"
          style={{
            background:
              'radial-gradient(circle, rgba(139, 92, 246, 0.09) 0%, rgba(109, 40, 217, 0.03) 45%, transparent 72%)',
          }}
        />
      </div>

      {/* Aceternity + Gemini inspired Glowing Circuit Tracing Beam Rail (1280px+ gutters) */}
      <div
        aria-hidden="true"
        className="no-print pointer-events-none hidden xl:block absolute left-1 2xl:left-5 top-0 bottom-0 w-20 z-20"
      >
        <svg
          width="80"
          height={height}
          viewBox={`0 0 80 ${height}`}
          fill="none"
          className="overflow-visible"
        >
          <defs>
            <linearGradient id="tracing-beam-grad" x1="0" y1="0" x2="0" y2={height} gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00E5FF" />
              <stop offset="28%" stopColor="#38BDF8" />
              <stop offset="56%" stopColor="#8B5CF6" />
              <stop offset="82%" stopColor="#00E5FF" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
            <linearGradient id="gemini-strand-grad" x1="0" y1="0" x2="0" y2={height} gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.45" />
              <stop offset="50%" stopColor="#00E5FF" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.45" />
            </linearGradient>
          </defs>

          {/* Static underlying PCB spine */}
          <path
            d={mainPathD}
            className="stroke-slate-300/75 dark:stroke-white/10"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Subtle Branching Circuit Spurs at Each Section */}
          {waypoints.map((wp, idx) => {
            const reached = idx <= activeWaypointIdx;
            const branchD = `M ${wp.sideOffset} ${wp.y} L ${wp.sideOffset + 10} ${wp.y - 8} L ${wp.branchEndX} ${wp.y - 8}`;
            return (
              <g key={`branch-${wp.id}`}>
                <path
                  d={branchD}
                  className={
                    reached
                      ? 'stroke-[#0284C7]/60 dark:stroke-[#00E5FF]/60 transition-colors duration-500'
                      : 'stroke-slate-300/50 dark:stroke-white/8 transition-colors duration-500'
                  }
                  strokeWidth="1.15"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle
                  cx={wp.branchEndX}
                  cy={wp.y - 8}
                  r={reached ? 2.5 : 1.75}
                  className={
                    reached
                      ? 'fill-[#0284C7] dark:fill-[#00E5FF] transition-all duration-500'
                      : 'fill-slate-300/60 dark:fill-white/15 transition-all duration-500'
                  }
                />
              </g>
            );
          })}

          {/* Soft Outer Glow Halo Trail */}
          <path
            ref={beamHaloRef}
            d={mainPathD}
            stroke="url(#tracing-beam-grad)"
            strokeOpacity="0.22"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Secondary Gemini-style parallel filament */}
          <path
            ref={geminiStrandRef}
            d={geminiPathD}
            stroke="url(#gemini-strand-grad)"
            strokeWidth="1.15"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Active traced cyan-to-violet glowing beam */}
          <path
            ref={beamPathRef}
            d={mainPathD}
            stroke="url(#tracing-beam-grad)"
            strokeWidth="2.35"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              filter: 'drop-shadow(0 0 6px rgba(0, 229, 255, 0.45))',
            }}
          />

          {/* Section circuit waypoint pads */}
          {waypoints.map((wp, idx) => {
            const reached = idx <= activeWaypointIdx;
            const isCurrent = idx === activeWaypointIdx;
            return (
              <g key={wp.id} transform={`translate(${wp.sideOffset}, ${wp.y})`}>
                {isCurrent && (
                  <circle
                    r="11"
                    className="fill-cyan-500/12 dark:fill-[#00E5FF]/15 stroke-cyan-500/35 dark:stroke-[#00E5FF]/40"
                    strokeWidth="1"
                  />
                )}
                <circle
                  r={isCurrent ? 6.5 : 4.75}
                  className={
                    reached
                      ? 'fill-white dark:fill-[#080B12] stroke-[#0284C7] dark:stroke-[#00E5FF] transition-all duration-300'
                      : 'fill-white dark:fill-[#080B12] stroke-slate-300 dark:stroke-white/20 transition-all duration-300'
                  }
                  strokeWidth="1.5"
                />
                <circle
                  r={isCurrent ? 3 : 2}
                  className={
                    reached
                      ? 'fill-[#0284C7] dark:fill-[#00E5FF]'
                      : 'fill-slate-300 dark:fill-white/20'
                  }
                />
              </g>
            );
          })}

          {/* Traveling Glowing Energy Pulse Head */}
          <g ref={pulseDotRef} transform="translate(20, 16)">
            <circle r="11" fill="rgba(0, 229, 255, 0.16)" />
            <circle r="5" fill="#00E5FF" />
            <circle r="2.2" fill="#EAF2FF" />
          </g>
        </svg>
      </div>
    </>
  );
}
