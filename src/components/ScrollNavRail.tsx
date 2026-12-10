import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { scrollToTarget } from '../lib/smoothScroll';

interface ScrollNavRailProps {
  activeWaypointIdx: number;
  hidden?: boolean;
}

const RAIL_MARKERS = [
  { id: 'home', label: 'Home', href: '#top', waypointIndices: [0] },
  { id: 'about', label: 'About', href: '#about', waypointIndices: [1] },
  { id: 'projects', label: 'Projects', href: '#projects', waypointIndices: [2] },
  { id: 'skills', label: 'Skills', href: '#skills', waypointIndices: [3] },
  { id: 'education', label: 'Education', href: '#education', waypointIndices: [4] },
  { id: 'contact', label: 'Contact', href: '#contact', waypointIndices: [5] },
];

export function ScrollNavRail({ activeWaypointIdx, hidden = false }: ScrollNavRailProps) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  if (hidden) return null;

  return (
    <aside
      aria-label="Section scroll navigation"
      className="no-print hidden lg:flex fixed right-3 xl:right-5 top-1/2 -translate-y-1/2 z-30 flex-col items-end select-none"
    >
      <div className="relative flex flex-col items-end gap-4 py-2 px-1.5 rounded-2xl border border-slate-200/70 dark:border-white/8 bg-white/75 dark:bg-[#0D1422]/75 backdrop-blur-md shadow-sm">
        {/* Continuous vertical progress spine aligned through dot center */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[13px] top-4 bottom-4 w-[1.5px] rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden"
        >
          <motion.div
            className="w-full h-full origin-top bg-gradient-to-b from-[#0284C7] via-[#00E5FF] to-[#8B5CF6]"
            style={{ scaleY: prefersReducedMotion ? scrollYProgress : smoothProgress }}
          />
        </div>

        {RAIL_MARKERS.map((marker) => {
          const isActive = marker.waypointIndices.includes(activeWaypointIdx);
          return (
            <button
              key={marker.id}
              type="button"
              onClick={() => scrollToTarget(marker.href)}
              aria-label={`Jump to ${marker.label}`}
              aria-current={isActive ? 'location' : undefined}
              className="group relative z-10 flex items-center gap-2.5 pl-1 pr-1 py-0.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded-lg"
            >
              {/* Clean label: always crisp on 2xl (1536px+) gutters, floating pill-free reveal on hover/active at 1024-1535px */}
              <span
                className={`text-[11px] font-mono tracking-tight whitespace-nowrap transition-all duration-200 ${
                  isActive
                    ? 'text-cyan-700 dark:text-[#00E5FF] font-semibold opacity-100 hidden 2xl:inline-block'
                    : 'text-slate-500 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-[#EAF2FF] hidden 2xl:inline-block'
                }`}
              >
                {marker.label}
              </span>

              {/* Floating hover/focus tooltip label on 1024px–1535px so right gutter stays compact */}
              <span
                className={`2xl:hidden pointer-events-none absolute right-7 px-2 py-0.5 rounded-md text-[11px] font-mono whitespace-nowrap border shadow-sm transition-all duration-150 ${
                  isActive
                    ? 'opacity-0 group-hover:opacity-100 bg-white dark:bg-[#131B29] border-cyan-500/40 text-cyan-700 dark:text-[#00E5FF]'
                    : 'opacity-0 group-hover:opacity-100 bg-white dark:bg-[#131B29] border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200'
                }`}
              >
                {marker.label}
              </span>

              {/* Marker Node */}
              <span
                className={`relative w-3.5 h-3.5 rounded-full flex items-center justify-center transition-all duration-300 ${
                  isActive
                    ? 'bg-cyan-500/18 dark:bg-[#00E5FF]/20 ring-1 ring-cyan-600/50 dark:ring-[#00E5FF]/60 shadow-[0_0_12px_rgba(0,229,255,0.65)]'
                    : 'bg-transparent group-hover:bg-slate-200/70 dark:group-hover:bg-white/10'
                }`}
              >
                <span
                  className={`rounded-full transition-all duration-300 ${
                    isActive
                      ? 'w-2 h-2 bg-cyan-600 dark:bg-[#00E5FF]'
                      : 'w-1.5 h-1.5 bg-slate-400/70 dark:bg-white/30 group-hover:bg-slate-700 dark:group-hover:bg-[#EAF2FF]'
                  }`}
                />
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
