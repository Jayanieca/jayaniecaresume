import { useEffect, useId, useState } from 'react';
import type { ProjectItem, SchematicKind } from '../data/portfolioData';

interface ProjectVisualProps {
  project: ProjectItem;
  compact?: boolean;
}

function SchematicArtwork({ kind, title }: { kind: SchematicKind; title: string }) {
  const mosfetGradId = useId();

  if (kind === 'mosfet') {
    return (
      <svg
        viewBox="0 0 400 300"
        role="img"
        aria-label={`${title} power electronics schematic`}
        className="w-full h-full"
      >
        <defs>
          <linearGradient id={mosfetGradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.85" />
          </linearGradient>
        </defs>
        <rect width="400" height="300" className="fill-slate-100 dark:fill-[#0B111E]" />
        <g className="stroke-slate-300 dark:stroke-slate-800" strokeWidth="1">
          <line x1="0" y1="75" x2="400" y2="75" />
          <line x1="0" y1="150" x2="400" y2="150" />
          <line x1="0" y1="225" x2="400" y2="225" />
          <line x1="100" y1="0" x2="100" y2="300" />
          <line x1="200" y1="0" x2="200" y2="300" />
          <line x1="300" y1="0" x2="300" y2="300" />
        </g>
        {/* Circuit blocks */}
        <rect
          x="36"
          y="108"
          width="88"
          height="56"
          rx="8"
          className="fill-white dark:fill-[#131B29] stroke-cyan-600/60 dark:stroke-[#00E5FF]/60"
          strokeWidth="1.5"
        />
        <text
          x="80"
          y="140"
          textAnchor="middle"
          className="fill-slate-800 dark:fill-[#EAF2FF] text-[11px] font-mono"
        >
          DC INPUT
        </text>
        <circle
          cx="200"
          cy="136"
          r="34"
          className="fill-white dark:fill-[#131B29]"
          stroke={`url(#${mosfetGradId})`}
          strokeWidth="2"
        />
        <text
          x="200"
          y="133"
          textAnchor="middle"
          className="fill-cyan-700 dark:fill-[#00E5FF] text-[10px] font-mono"
        >
          MOSFET
        </text>
        <text
          x="200"
          y="147"
          textAnchor="middle"
          className="fill-slate-500 dark:fill-slate-400 text-[9px] font-mono"
        >
          PWM GATE
        </text>
        <rect
          x="276"
          y="108"
          width="88"
          height="56"
          rx="8"
          className="fill-white dark:fill-[#131B29] stroke-violet-600/60 dark:stroke-[#8B5CF6]/60"
          strokeWidth="1.5"
        />
        <text
          x="320"
          y="140"
          textAnchor="middle"
          className="fill-slate-800 dark:fill-[#EAF2FF] text-[11px] font-mono"
        >
          LOAD CELL
        </text>
        <path
          d="M124 136 H166 M234 136 H276 M200 170 V222 H80 V164"
          fill="none"
          stroke={`url(#${mosfetGradId})`}
          strokeWidth="1.75"
        />
        <rect
          x="136"
          y="206"
          width="128"
          height="32"
          rx="6"
          className="fill-white dark:fill-[#131B29] stroke-slate-300 dark:stroke-slate-700"
        />
        <text
          x="200"
          y="226"
          textAnchor="middle"
          className="fill-slate-600 dark:fill-slate-300 text-[10px] font-mono"
        >
          ADAPTIVE FEEDBACK
        </text>
      </svg>
    );
  }

  if (kind === 'icu') {
    return (
      <svg
        viewBox="0 0 400 300"
        role="img"
        aria-label={`${title} triage architecture diagram`}
        className="w-full h-full"
      >
        <rect width="400" height="300" className="fill-slate-100 dark:fill-[#0B111E]" />
        <rect
          x="28"
          y="36"
          width="344"
          height="228"
          rx="12"
          className="fill-white dark:fill-[#131B29] stroke-slate-300 dark:stroke-slate-700"
          strokeWidth="1.2"
        />
        <line
          x1="28"
          y1="72"
          x2="372"
          y2="72"
          className="stroke-slate-200 dark:stroke-slate-800"
        />
        <text
          x="46"
          y="58"
          className="fill-slate-700 dark:fill-[#EAF2FF] text-[11px] font-mono"
        >
          TRIAGE PRIORITY MATRIX
        </text>
        {[0, 1, 2, 3].map((row) => {
          const y = 92 + row * 40;
          const barW = 210 - row * 38;
          return (
            <g key={row}>
              <rect
                x="46"
                y={y}
                width="308"
                height="28"
                rx="6"
                className="fill-slate-50 dark:fill-[#0C1220] stroke-slate-200 dark:stroke-slate-800"
              />
              <rect
                x="54"
                y={y + 8}
                width={barW}
                height="12"
                rx="3"
                className={
                  row === 0
                    ? 'fill-cyan-500/80 dark:fill-[#00E5FF]/80'
                    : row === 1
                      ? 'fill-violet-500/75 dark:fill-[#8B5CF6]/75'
                      : 'fill-slate-400/50 dark:fill-slate-600/70'
                }
              />
              <text
                x="338"
                y={y + 18}
                textAnchor="end"
                className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono"
              >
                P0{row + 1}
              </text>
            </g>
          );
        })}
      </svg>
    );
  }

  // Mobile app schematics for ShareFlow and WhoWasThat
  const isShareFlow = kind === 'shareflow';
  return (
    <svg
      viewBox="0 0 400 300"
      role="img"
      aria-label={`${title} offline Android architecture wireframe`}
      className="w-full h-full"
    >
      <rect width="400" height="300" className="fill-slate-100 dark:fill-[#0B111E]" />
      {/* Phone outline */}
      <rect
        x="128"
        y="24"
        width="144"
        height="252"
        rx="20"
        className="fill-white dark:fill-[#131B29] stroke-cyan-600/60 dark:stroke-[#00E5FF]/55"
        strokeWidth="1.6"
      />
      <rect
        x="174"
        y="34"
        width="52"
        height="5"
        rx="2.5"
        className="fill-slate-300 dark:fill-slate-700"
      />
      <text
        x="146"
        y="66"
        className="fill-slate-800 dark:fill-[#EAF2FF] text-[11px] font-mono"
      >
        {isShareFlow ? 'ShareFlow' : 'WhoWasThat'}
      </text>
      <text
        x="146"
        y="80"
        className="fill-cyan-700 dark:fill-[#00E5FF] text-[9px] font-mono"
      >
        {isShareFlow ? 'OFFLINE ROOM DB' : 'LOCAL CONTACTS'}
      </text>
      {[0, 1, 2].map((idx) => (
        <g key={idx}>
          <rect
            x="144"
            y={96 + idx * 46}
            width="112"
            height="36"
            rx="8"
            className="fill-slate-50 dark:fill-[#0B111E] stroke-slate-200 dark:stroke-slate-700"
          />
          <circle
            cx="158"
            cy={114 + idx * 46}
            r="6"
            className={
              idx % 2 === 0
                ? 'fill-cyan-500/70 dark:fill-[#00E5FF]/70'
                : 'fill-violet-500/70 dark:fill-[#8B5CF6]/70'
            }
          />
          <rect
            x="172"
            y={107 + idx * 46}
            width="70"
            height="5"
            rx="2"
            className="fill-slate-400/60 dark:fill-slate-500/60"
          />
          <rect
            x="172"
            y={117 + idx * 46}
            width="46"
            height="4"
            rx="2"
            className="fill-slate-300/70 dark:fill-slate-700"
          />
        </g>
      ))}
      <rect
        x="144"
        y="238"
        width="112"
        height="22"
        rx="6"
        className="fill-cyan-600/15 dark:fill-[#00E5FF]/15 stroke-cyan-600/40 dark:stroke-[#00E5FF]/40"
      />
      <text
        x="200"
        y="252"
        textAnchor="middle"
        className="fill-cyan-800 dark:fill-[#00E5FF] text-[9px] font-mono"
      >
        JETPACK COMPOSE
      </text>
    </svg>
  );
}

export function ProjectVisual({ project, compact = false }: ProjectVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [project.id]);

  return (
    <div className="relative w-full aspect-[4/3] overflow-hidden rounded-xl border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-[#0B111E]">
      {project.conceptImage && !imgFailed ? (
        <img
          src={project.conceptImage}
          alt={project.conceptImageAlt || `${project.title} concept render`}
          referrerPolicy="no-referrer"
          loading={compact ? 'lazy' : 'eager'}
          draggable={false}
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      ) : (
        <SchematicArtwork kind={project.schematicKind || 'mosfet'} title={project.title} />
      )}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
      <div className="pointer-events-none absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-slate-200">
        <span className="truncate">
          {project.conceptImage && !imgFailed ? 'Concept Visual · Media Slot' : 'Schematic Visual · Media Slot'}
        </span>
        {!compact && <span className="shrink-0 text-cyan-300">Preview</span>}
      </div>
    </div>
  );
}
