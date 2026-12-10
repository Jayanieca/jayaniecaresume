import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDown,
  ArrowDownRight,
  FileText,
  Mail,
  Moon,
  Radio,
  Sun,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { scrollToTarget } from '../lib/smoothScroll';
import { SiliconNeuralCanvas } from './SiliconNeuralCanvas';
import {
  MagneticButton,
  MaskRevealText,
  ParallaxLayer,
  StaggeredLine,
  StaggeredTypography,
  TiltCard,
} from './MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onExploreProjects: () => void;
  onOpenResume: () => void;
  onContact: () => void;
}

export function HeroSection({
  theme,
  onToggleTheme,
  onExploreProjects,
  onOpenResume,
  onContact,
}: HeroSectionProps) {
  const heroSectionRef = useRef<HTMLElement | null>(null);
  const heroStageRef = useRef<HTMLDivElement | null>(null);
  const [pointerGlow, setPointerGlow] = useState({ x: 68, y: 42, active: false });

  useEffect(() => {
    const heroSection = heroSectionRef.current;
    const heroStage = heroStageRef.current;
    if (!heroSection || !heroStage) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const tween = gsap.to(heroStage, {
        scale: 0.92,
        y: -44,
        opacity: 0.25,
        ease: 'none',
        scrollTrigger: {
          trigger: heroSection,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.45,
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    setPointerGlow({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <section
      ref={heroSectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setPointerGlow((prev) => ({ ...prev, active: false }))}
      className="py-12 md:py-20 lg:py-24 relative overflow-x-clip"
    >
      {/* Subtle cursor-responsive laboratory illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div
          className="absolute inset-0 transition-opacity duration-500"
          style={{
            opacity: pointerGlow.active ? 0.9 : 0.55,
            background: `radial-gradient(580px circle at ${pointerGlow.x}% ${pointerGlow.y}%, rgba(0, 229, 255, 0.11), rgba(139, 92, 246, 0.06) 45%, transparent 72%)`,
          }}
        />
      </div>

      <div ref={heroStageRef} className="max-w-[1200px] mx-auto px-6 will-change-transform">
        {/* Hero Utility Row: System-Online Indicator & Theme Switch */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 md:mb-12">
          <div className="inline-flex items-center gap-3 px-3.5 py-1.5 rounded-xl border border-cyan-500/25 dark:border-[#00E5FF]/25 bg-white/80 dark:bg-[#131B29]/80 backdrop-blur-sm text-xs font-mono text-slate-700 dark:text-slate-200 shadow-[0_0_24px_-6px_rgba(0,229,255,0.3)]">
            <span className="relative flex items-center justify-center w-4 h-4">
              <Radio className="w-3.5 h-3.5 text-cyan-700 dark:text-[#00E5FF] drop-shadow-[0_0_6px_rgba(0,229,255,0.85)]" />
            </span>
            <span className="text-cyan-800 dark:text-[#00E5FF] font-medium">System Online</span>
            <span aria-hidden="true" className="text-slate-400">·</span>
            <span>VIT Chennai &apos;29</span>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-white/12 bg-white/90 dark:bg-[#131B29]/90 text-xs font-mono text-slate-700 dark:text-slate-200 hover:border-cyan-500/50 transition-colors cursor-pointer"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-400" />
                <span>Light Mode</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-violet-700" />
                <span>Dark Mode</span>
              </>
            )}
          </button>
        </div>

        {/* Split Hero Exhibition Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <StaggeredTypography immediate className="lg:col-span-6 flex flex-col justify-center">
            <MaskRevealText immediate delay={0.04}>
              <h1 className="text-[2.65rem] sm:text-6xl lg:text-[4.35rem] xl:text-[4.85rem] font-bold uppercase tracking-tight leading-[0.95] text-slate-950 dark:text-[#EAF2FF] [text-wrap:balance]">
                {PROFILE.name}
              </h1>
            </MaskRevealText>

            <MaskRevealText immediate delay={0.12}>
              <p className="mt-4 text-base sm:text-xl lg:text-2xl font-display font-semibold uppercase tracking-[0.14em] text-slate-700 dark:text-slate-200">
                From Silicon to{' '}
                <span className="bg-gradient-to-r from-[#0284C7] via-[#00E5FF] to-[#8B5CF6] bg-clip-text text-transparent">
                  Intelligence.
                </span>
              </p>
            </MaskRevealText>

            <StaggeredLine>
              <p className="mt-6 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                {PROFILE.intro}
              </p>
            </StaggeredLine>

            <StaggeredLine>
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <MagneticButton
                  onClick={onExploreProjects}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium bg-slate-900 text-white dark:bg-[#00E5FF] dark:text-[#080B12] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer shadow-[0_12px_30px_-10px_rgba(0,229,255,0.45)]"
                >
                  <span>Explore Projects</span>
                  <ArrowDownRight className="w-4 h-4" />
                </MagneticButton>

                <MagneticButton
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium border border-slate-300 dark:border-white/15 bg-white dark:bg-[#131B29] text-slate-900 dark:text-[#EAF2FF] hover:border-cyan-500/50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FileText className="w-4 h-4 text-violet-700 dark:text-[#8B5CF6]" />
                  <span>View Resume</span>
                </MagneticButton>

                <button
                  type="button"
                  onClick={onContact}
                  className="nav-link-underline inline-flex items-center gap-2 px-3 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-cyan-700 dark:hover:text-[#00E5FF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Mail className="w-4 h-4" />
                  <span>Contact Me</span>
                </button>
              </div>
            </StaggeredLine>
          </StaggeredTypography>

          <ParallaxLayer offset={-10} className="lg:col-span-6 flex">
            <TiltCard
              disableTilt
              className="w-full gradient-border-card rounded-2xl border border-slate-200/90 dark:border-white/12 bg-white/80 dark:bg-[#0B111E]/90 backdrop-blur-md overflow-hidden flex items-stretch shadow-[0_24px_65px_-20px_rgba(0,229,255,0.18)]"
            >
              <SiliconNeuralCanvas theme={theme} />
            </TiltCard>
          </ParallaxLayer>
        </div>

        {/* Full-Width 4-Column Highlights Strip Below Hero Split */}
        <div className="mt-10 md:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 pt-8 border-t border-slate-200/80 dark:border-white/10">
          <TiltCard
            disableTilt
            className="gradient-border-card rounded-xl border border-slate-200/80 dark:border-white/8 bg-white/75 dark:bg-[#131B29]/75 px-4 py-3.5 transition-colors hover:border-cyan-500/35 dark:hover:border-[#00E5FF]/35"
          >
            <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
              Degree Track
            </div>
            <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-[#EAF2FF]">
              B.Tech ECE · VIT Chennai
            </div>
          </TiltCard>
          <TiltCard
            disableTilt
            className="gradient-border-card rounded-xl border border-slate-200/80 dark:border-white/8 bg-white/75 dark:bg-[#131B29]/75 px-4 py-3.5 transition-colors hover:border-cyan-500/35 dark:hover:border-[#00E5FF]/35"
          >
            <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
              Graduation Class
            </div>
            <div className="mt-1 text-sm font-semibold font-mono tabular-nums text-slate-900 dark:text-[#EAF2FF]">
              2029 (Year 2)
            </div>
          </TiltCard>
          <TiltCard
            disableTilt
            className="gradient-border-card rounded-xl border border-slate-200/80 dark:border-white/8 bg-white/75 dark:bg-[#131B29]/75 px-4 py-3.5 transition-colors hover:border-cyan-500/35 dark:hover:border-[#00E5FF]/35"
          >
            <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
              Core Intersection
            </div>
            <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-[#EAF2FF]">
              AI · Embedded · Quantum
            </div>
          </TiltCard>
          <TiltCard
            disableTilt
            className="gradient-border-card rounded-xl border border-slate-200/80 dark:border-white/8 bg-white/75 dark:bg-[#131B29]/75 px-4 py-3.5 transition-colors hover:border-cyan-500/35 dark:hover:border-[#00E5FF]/35"
          >
            <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
              Portfolio Index
            </div>
            <div className="mt-1 text-sm font-semibold font-mono tabular-nums text-cyan-700 dark:text-[#00E5FF]">
              10 Projects · 08 Credentials
            </div>
          </TiltCard>
        </div>

        {/* Scroll Discovery Cue */}
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => scrollToTarget('#about')}
            aria-label="Scroll to About section"
            className="group inline-flex flex-col items-center gap-2.5 text-[11px] font-mono tracking-wider text-slate-500 dark:text-slate-400 hover:text-cyan-700 dark:hover:text-[#00E5FF] transition-colors cursor-pointer"
          >
            <span>Scroll to explore</span>
            <span className="relative w-px h-9 bg-slate-300/70 dark:bg-white/15 overflow-hidden">
              <span className="animate-scroll-cue absolute inset-x-0 top-0 h-5 bg-gradient-to-b from-transparent via-[#00E5FF] to-[#8B5CF6]" />
            </span>
            <ArrowDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
