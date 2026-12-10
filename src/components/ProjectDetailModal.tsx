import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  Layers,
  Users,
  X,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';
import { ProjectGallery } from './ProjectGallery';
import { CircuitSectionDivider } from './MotionPrimitives';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

const CASE_STUDY_SECTIONS = [
  { id: 'cs-overview', label: 'Overview' },
  { id: 'cs-architecture', label: 'Architecture' },
  { id: 'cs-execution', label: 'Execution' },
  { id: 'cs-media', label: 'Images' },
  { id: 'cs-video', label: 'Video' },
];

interface CaseStudyStageProps {
  project: ProjectItem;
  currentIdx: number;
  prevProject: ProjectItem;
  nextProject: ProjectItem;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

function CaseStudyStage({
  project,
  currentIdx,
  prevProject,
  nextProject,
  onClose,
  onSelectProject,
}: CaseStudyStageProps) {
  const prefersReducedMotion = useReducedMotion();
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const backButtonRef = useRef<HTMLButtonElement | null>(null);

  const [activeNavSection, setActiveNavSection] = useState('cs-overview');
  const sections = CASE_STUDY_SECTIONS.filter((section) =>
    section.id === 'cs-media' ? Boolean(project.screenshots?.length) :
    section.id === 'cs-video' ? Boolean(project.demoVideoUrl) : true
  );

  // Mounted alongside scrollContainerRef so container ref attaches cleanly on every open
  const { scrollYProgress } = useScroll({
    container: scrollContainerRef,
  });
  const visualParallaxY = useTransform(scrollYProgress, [0, 0.5], [0, -18]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      backButtonRef.current?.focus({ preventScroll: true });
    }, 40);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    setActiveNavSection('cs-overview');
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [project]);

  const jumpToInternalSection = (id: string) => {
    setActiveNavSection(id);
    const container = scrollContainerRef.current;
    const target = container?.querySelector(`#${id}`) as HTMLElement | null;
    if (container && target) {
      const top = Math.max(0, target.offsetTop - 88);
      container.scrollTo({
        top,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    }
  };

  const handleInternalScroll = () => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const scrollPos = container.scrollTop + 140;
    let current = CASE_STUDY_SECTIONS[0].id;
    for (const sec of sections) {
      const el = container.querySelector(`#${sec.id}`) as HTMLElement | null;
      if (el && el.offsetTop <= scrollPos) {
        current = sec.id;
      }
    }
    setActiveNavSection((prev) => (prev === current ? prev : current));
  };

  return (
    <motion.div
      key="case-study-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 bg-slate-950/75 dark:bg-[#05080F]/88 backdrop-blur-xl flex flex-col"
    >
      {/* Expanding Full-Screen Container */}
      <motion.div
        key="case-study-shell"
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 12 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        style={{
          boxShadow: `inset 0 0 0 1px ${project.accent.ring}`,
        }}
        className="relative w-full h-full flex flex-col bg-[#F5F7FB] dark:bg-[#080B12] text-slate-900 dark:text-[#EAF2FF] overflow-hidden"
      >
        {/* Project-Specific Ambient Lighting Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 transition-all duration-700"
          style={{
            background: `
              radial-gradient(760px circle at 18% 12%, ${project.accent.primaryGlow}, transparent 64%),
              radial-gradient(640px circle at 84% 28%, ${project.accent.secondaryGlow}, transparent 68%)
            `,
          }}
        />

        {/* Subtle Lab Grid Overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 lab-grid-bg opacity-45 dark:opacity-65"
        />

        {/* Sticky Top Case-Study Navigation Bar */}
        <header className="relative z-20 border-b border-slate-200/80 dark:border-white/10 bg-white/85 dark:bg-[#080B12]/88 backdrop-blur-md">
          {/* Top Reading Progress Line */}
          <motion.div
            aria-hidden="true"
            className="absolute top-0 left-0 right-0 h-[2px] origin-left"
            style={{
              scaleX: scrollYProgress,
              background: `linear-gradient(90deg, ${project.accent.hex}, ${project.accent.secondaryHex})`,
            }}
          />

          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
            {/* Back to Project Wheel */}
            <button
              ref={backButtonRef}
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-white/12 bg-white dark:bg-[#131B29] text-xs font-medium text-slate-800 dark:text-[#EAF2FF] hover:border-cyan-500/50 dark:hover:border-[#00E5FF]/50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" style={{ color: project.accent.hex }} />
              <span>Back to Project Wheel</span>
            </button>

            {/* Sticky Internal Section Nav (Desktop) */}
            <LayoutGroup id="case-study-nav">
              <nav
                aria-label="Case study sections"
                className="hidden md:flex items-center gap-1 p-1 rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-100/70 dark:bg-[#131B29]/75"
              >
                {sections.map((sec) => {
                  const active = activeNavSection === sec.id;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => jumpToInternalSection(sec.id)}
                      className={`relative px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'text-slate-950 dark:text-[#EAF2FF]'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="case-study-active-section"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          style={{ borderColor: project.accent.ring }}
                          className="absolute inset-0 rounded-lg bg-white dark:bg-[#1C273B] border shadow-xs"
                        />
                      )}
                      <span className="relative z-10">{sec.label}</span>
                    </button>
                  );
                })}
              </nav>
            </LayoutGroup>

            {/* Right Controls: Number Counter + Quick Prev/Next + Close */}
            <div className="flex items-center gap-2 shrink-0">
              <span
                style={{ color: project.accent.hex }}
                className="hidden sm:inline-block text-xs font-mono tabular-nums font-semibold mr-1"
              >
                {String(currentIdx + 1).padStart(2, '0')} / {PROJECTS.length}
              </span>

              <button
                type="button"
                onClick={() => onSelectProject(prevProject)}
                aria-label={`Previous project: ${prevProject.title}`}
                className="w-9 h-9 rounded-xl border border-slate-200 dark:border-white/12 bg-white dark:bg-[#131B29] hidden sm:flex items-center justify-center hover:border-cyan-500/45 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onSelectProject(nextProject)}
                aria-label={`Next project: ${nextProject.title}`}
                className="w-9 h-9 rounded-xl border border-slate-200 dark:border-white/12 bg-white dark:bg-[#131B29] hidden sm:flex items-center justify-center hover:border-cyan-500/45 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project detail view"
                className="w-10 h-10 rounded-xl flex items-center justify-center border border-slate-200 dark:border-white/12 bg-white dark:bg-[#131B29] hover:bg-slate-100 dark:hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
          <nav aria-label="Case study sections on mobile" className="flex gap-2 overflow-x-auto border-t border-slate-200 px-4 py-2 dark:border-white/10 md:hidden">
            {sections.map((section) => <button key={section.id} type="button" onClick={() => jumpToInternalSection(section.id)} aria-current={activeNavSection === section.id ? 'location' : undefined} className="shrink-0 rounded-lg border border-slate-300 px-3 py-1.5 text-xs aria-current:border-cyan-500 dark:border-white/20">{section.label}</button>)}
          </nav>
        </header>

        {/* Independently Scrollable Full-Screen Editorial Content */}
        <div
          ref={scrollContainerRef}
          data-lenis-prevent
          onScroll={handleInternalScroll}
          className="relative z-10 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain"
        >
          <motion.article
            key={project.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 md:py-12 space-y-12"
          >
              {/* 01 · Hero Exhibition Stage */}
              <section id="cs-overview" className="space-y-8">
                <motion.div
                  initial={prefersReducedMotion ? false : 'hidden'}
                  animate="visible"
                  variants={{
                    hidden: {},
                    visible: { transition: { staggerChildren: 0.06 } },
                  }}
                  className="space-y-5"
                >
                  {/* Clean unboxed metadata row */}
                  <motion.div
                    variants={{
                      hidden: { opacity: 0, y: 10 },
                      visible: { opacity: 1, y: 0, transition: { duration: 0.36 } },
                    }}
                    className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono"
                  >
                    <span style={{ color: project.accent.hex }} className="font-semibold">
                      Project {String(currentIdx + 1).padStart(2, '0')} of {PROJECTS.length}
                    </span>
                    <span aria-hidden="true" className="text-slate-400">
                      ·
                    </span>
                    <span className="text-slate-600 dark:text-slate-300">
                      {project.category}
                    </span>
                    <span aria-hidden="true" className="text-slate-400">
                      ·
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-slate-800 dark:text-[#EAF2FF]">
                      {project.status === 'In Progress' ? (
                        <Clock className="w-3.5 h-3.5 text-amber-500" />
                      ) : project.status === 'Group Project' ? (
                        <Users className="w-3.5 h-3.5 text-violet-400" />
                      ) : (
                        <CheckCircle2 className="w-3.5 h-3.5" style={{ color: project.accent.hex }} />
                      )}
                      <span>{project.status}</span>
                    </span>
                  </motion.div>

                  {/* Oversized Project Title */}
                  <motion.h1
                    id="project-modal-title"
                    variants={{
                      hidden: { opacity: 0, y: 16 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.44, ease: [0.16, 1, 0.3, 1] },
                      },
                    }}
                    className="text-3xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight leading-[1.06] text-slate-950 dark:text-[#EAF2FF] max-w-4xl [text-wrap:balance]"
                  >
                    {project.title}
                  </motion.h1>

                  {/* Complete Project Description */}
                  <motion.p
                    variants={{
                      hidden: { opacity: 0, y: 12 },
                      visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
                    }}
                    className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl"
                  >
                    {project.overview}
                  </motion.p>

                  {/* Glowing Technology Stack Tags */}
                  <motion.div
                    variants={{
                      hidden: { opacity: 0, y: 10 },
                      visible: { opacity: 1, y: 0, transition: { duration: 0.36 } },
                    }}
                    className="flex flex-wrap items-center gap-2 pt-1"
                  >
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        style={{
                          borderColor: project.accent.ring,
                          boxShadow: `0 0 18px -8px ${project.accent.primaryGlow}`,
                        }}
                        className="px-3 py-1.5 rounded-lg border bg-white/90 dark:bg-[#131B29]/90 text-xs font-mono text-slate-800 dark:text-[#EAF2FF] whitespace-nowrap"
                      >
                        {tech}
                      </span>
                    ))}
                  </motion.div>

                  {/* Conditional Authentic External Links Only */}
                  {(project.githubUrl || project.liveDemoUrl) && (
                    <motion.div
                      variants={{
                        hidden: { opacity: 0, y: 8 },
                        visible: { opacity: 1, y: 0, transition: { duration: 0.32 } },
                      }}
                      className="flex flex-wrap items-center gap-3 pt-2"
                    >
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            backgroundColor: project.accent.hex,
                            boxShadow: `0 12px 30px -10px ${project.accent.primaryGlow}`,
                          }}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium text-[#080B12] hover:opacity-90 transition-opacity"
                        >
                          <span>View GitHub Repository</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {project.liveDemoUrl && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium border border-slate-300 dark:border-white/15 bg-white dark:bg-[#131B29] text-slate-900 dark:text-[#EAF2FF] hover:border-cyan-500/50 transition-colors"
                        >
                          <span>Open Live Demo</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </motion.div>
                  )}
                </motion.div>

                {/* Large Showcase Visual with Subtle Parallax */}
                <motion.div
                  style={prefersReducedMotion ? undefined : { y: visualParallaxY }}
                  className="rounded-2xl p-2 sm:p-3 border border-slate-200/90 dark:border-white/12 bg-white/85 dark:bg-[#131B29]/85 backdrop-blur-md"
                >
                  <div
                    style={{
                      boxShadow: `0 24px 70px -24px ${project.accent.primaryGlow}`,
                    }}
                    className="rounded-xl overflow-hidden"
                  >
                    <ProjectVisual project={project} />
                  </div>
                  <p className="mt-3 px-2 pb-1 text-xs font-mono text-slate-500 dark:text-slate-400 leading-relaxed">
                    {project.mediaSlotNote}
                  </p>
                </motion.div>
              </section>

              <CircuitSectionDivider label="SYSTEM ARCHITECTURE & CONTEXT" />

              {/* 02 · Asymmetric Bento Section: Problem Statement, Objective (if present) & System Architecture */}
              <section id="cs-architecture" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                <div className="lg:col-span-5 flex flex-col gap-6">
                  <div
                    style={{ borderColor: project.accent.ring }}
                    className="flex-1 rounded-2xl border bg-white/90 dark:bg-[#131B29]/90 p-6 md:p-7 flex flex-col justify-between"
                  >
                    <div>
                      <p
                        style={{ color: project.accent.hex }}
                        className="text-xs font-mono tracking-wider mb-3"
                      >
                        Problem Statement
                      </p>
                      <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                        {project.problemStatement}
                      </p>
                    </div>

                    {project.objective && (
                      <div className="mt-6 pt-5 border-t border-slate-200/80 dark:border-white/10">
                        <p className="text-xs font-mono tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                          Engineering Objective
                        </p>
                        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                          {project.objective}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white/90 dark:bg-[#131B29]/90 p-6 md:p-7">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-mono tracking-wider text-slate-500 dark:text-slate-400">
                        Current Development Progress
                      </span>
                      <span style={{ color: project.accent.hex }} className="text-xs font-mono">
                        {project.status}
                      </span>
                    </div>
                    <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                      {project.currentProgress}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-white/10 bg-white/90 dark:bg-[#131B29]/90 p-6 md:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2.5 text-xs font-mono text-slate-500 dark:text-slate-400 mb-5">
                      <Layers className="w-4 h-4" style={{ color: project.accent.hex }} />
                      <span>System Architecture Pipeline</span>
                    </div>

                    <ol className="space-y-4">
                      {project.architecture.map((step, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-4 p-3.5 rounded-xl border border-slate-200/70 dark:border-white/8 bg-slate-50/70 dark:bg-[#0B111E]/75"
                        >
                          <span
                            style={{ color: project.accent.hex }}
                            className="font-mono text-xs font-semibold tabular-nums mt-0.5 shrink-0"
                          >
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <span className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                            {step}
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </section>

              <CircuitSectionDivider label="IMPLEMENTATION & EVOLUTION" />

              {/* 03 · Execution, Challenges & Future Improvements Bento */}
              <section id="cs-execution" className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
                <div className="md:col-span-7 rounded-2xl border border-slate-200 dark:border-white/10 bg-white/90 dark:bg-[#131B29]/90 p-6 md:p-8">
                  <h2 className="text-base font-semibold text-slate-900 dark:text-[#EAF2FF] mb-4">
                    Implementation Details
                  </h2>
                  <ul className="space-y-3.5 text-sm text-slate-600 dark:text-slate-300">
                    {project.implementation.map((step, i) => (
                      <li key={i} className="flex gap-3">
                        <span
                          style={{ color: project.accent.secondaryHex }}
                          className="font-mono text-xs mt-0.5 shrink-0"
                        >
                          —
                        </span>
                        <span className="leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ul>

                  {project.features && project.features.length > 0 && (
                    <div className="mt-6 pt-5 border-t border-slate-200/80 dark:border-white/10">
                      <h3 className="text-xs font-mono tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                        Key Capabilities
                      </h3>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                        {project.features.map((feat, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span style={{ color: project.accent.hex }} className="font-mono text-xs mt-0.5">
                              ·
                            </span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="md:col-span-5 flex flex-col gap-6">
                  <div className="flex-1 rounded-2xl border border-slate-200 dark:border-white/10 bg-white/90 dark:bg-[#131B29]/90 p-6">
                    <h2 className="text-xs font-mono tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
                      Engineering Challenges
                    </h2>
                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {project.challenges}
                    </p>
                  </div>

                  <div className="flex-1 rounded-2xl border border-slate-200 dark:border-white/10 bg-white/90 dark:bg-[#131B29]/90 p-6">
                    <h2 className="text-xs font-mono tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
                      Future Improvements
                    </h2>
                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {project.futureImprovements}
                    </p>
                  </div>
                </div>
              </section>

              {Boolean(project.screenshots?.length) && <>
                <CircuitSectionDivider label="PROJECT IMAGES" />
                <section id="cs-media" className="space-y-4 scroll-mt-32">
                  <h2 className="text-base font-semibold text-slate-900 dark:text-[#EAF2FF]">Project Images</h2>
                  <ProjectGallery key={project.id} project={project} />
                </section>
              </>}

              {project.demoVideoUrl && <>
                <CircuitSectionDivider label="PROJECT VIDEO" />
                <section id="cs-video" className="space-y-4 scroll-mt-32">
                  <h2 className="text-base font-semibold text-slate-900 dark:text-[#EAF2FF]">Demo Video</h2>
                  <video controls preload="metadata" className="w-full rounded-2xl bg-black" src={project.demoVideoUrl} />
                </section>
              </>}

              {/* 05 · Bottom Case Study Navigation Dock */}
              <footer className="pt-8 pb-6 border-t border-slate-200 dark:border-white/10 grid grid-cols-1 md:grid-cols-3 gap-3 items-stretch">
                <button
                  type="button"
                  onClick={() => onSelectProject(prevProject)}
                  className="flex items-center gap-3 px-4 py-3.5 rounded-2xl border border-slate-200 dark:border-white/12 bg-white/90 dark:bg-[#131B29]/90 hover:border-cyan-500/45 dark:hover:border-[#00E5FF]/45 hover:-translate-y-0.5 transition-all text-left cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4 shrink-0 text-slate-500" />
                  <div className="min-w-0">
                    <div className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                      Previous Project
                    </div>
                    <div className="text-xs font-semibold text-slate-900 dark:text-[#EAF2FF] truncate">
                      {prevProject.title}
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  style={{
                    borderColor: project.accent.ring,
                    boxShadow: `0 10px 28px -12px ${project.accent.primaryGlow}`,
                  }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl border bg-slate-900 text-white dark:bg-[#00E5FF] dark:text-[#080B12] text-xs font-semibold hover:opacity-95 transition-opacity cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4 shrink-0" />
                  <span>Back to Project Wheel</span>
                </button>

                <button
                  type="button"
                  onClick={() => onSelectProject(nextProject)}
                  className="flex items-center justify-between gap-3 px-4 py-3.5 rounded-2xl border border-slate-200 dark:border-white/12 bg-white/90 dark:bg-[#131B29]/90 hover:border-cyan-500/45 dark:hover:border-[#00E5FF]/45 hover:-translate-y-0.5 transition-all text-right cursor-pointer"
                >
                  <div className="min-w-0 flex-1">
                    <div className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                      Next Project
                    </div>
                    <div className="text-xs font-semibold text-slate-900 dark:text-[#EAF2FF] truncate">
                      {nextProject.title}
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 shrink-0 text-slate-500" />
                </button>
              </footer>
          </motion.article>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function ProjectDetailModal({
  project,
  onClose,
  onSelectProject,
}: ProjectDetailModalProps) {
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef(false);

  const currentIdx = project ? PROJECTS.findIndex((p) => p.id === project.id) : -1;
  const prevProject =
    currentIdx >= 0 ? PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length] : null;
  const nextProject =
    currentIdx >= 0 ? PROJECTS[(currentIdx + 1) % PROJECTS.length] : null;

  // Capture & restore trigger element focus cleanly across open/close
  useEffect(() => {
    const isNowOpen = Boolean(project);
    if (isNowOpen && !wasOpenRef.current) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      wasOpenRef.current = true;
    } else if (!isNowOpen && wasOpenRef.current) {
      wasOpenRef.current = false;
      const toRestore = previousFocusRef.current;
      previousFocusRef.current = null;
      if (toRestore && typeof toRestore.focus === 'function') {
        window.setTimeout(() => toRestore.focus({ preventScroll: true }), 40);
      }
    }
  }, [project]);

  // Lock background page scroll & handle Escape / ArrowLeft / ArrowRight navigation
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      // Image navigation must never switch or close the underlying case study.
      if (e.defaultPrevented || document.querySelector('dialog[data-project-lightbox][open]')) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowLeft' && prevProject) {
        onSelectProject(prevProject);
      } else if (e.key === 'ArrowRight' && nextProject) {
        onSelectProject(nextProject);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose, onSelectProject, prevProject, nextProject]);

  return (
    <AnimatePresence>
      {project && prevProject && nextProject && (
        <CaseStudyStage
          key="case-study-stage"
          project={project}
          currentIdx={currentIdx}
          prevProject={prevProject}
          nextProject={nextProject}
          onClose={onClose}
          onSelectProject={onSelectProject}
        />
      )}
    </AnimatePresence>
  );
}
