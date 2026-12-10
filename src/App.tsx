import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Command,
  Menu,
  Moon,
  Sun,
  X,
} from 'lucide-react';

import {
  PROFILE,
  type ProjectItem,
} from './data/portfolioData';
import {
  scrollToTarget,
  setLenisInstance,
} from './lib/smoothScroll';

import { HeroSection } from './components/HeroSection';
import {
  CircuitSectionDivider,
  CursorSpotlight,
  ScrollProgressBar,
} from './components/MotionPrimitives';
import { ScrollTracingBeam } from './components/ScrollTracingBeam';
import { ScrollNavRail } from './components/ScrollNavRail';
import { AtmosphericCanvas } from './components/AtmosphericCanvas';
import { AboutBento } from './components/AboutBento';
import { ProjectsSection } from './components/ProjectsSection';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { SkillsSection } from './components/SkillsSection';
import { EducationTimeline } from './components/EducationTimeline';
import { ResumeModal } from './components/ResumeModal';
import { CommandPalette } from './components/CommandPalette';
import { PortfolioGuide } from './components/PortfolioGuide';
import { ContactFooter } from './components/ContactFooter';

gsap.registerPlugin(ScrollTrigger);

const NAV_LINKS = [
  {
    label: 'About',
    href: '#about',
    waypointIndices: [1],
  },
  {
    label: 'Projects',
    href: '#projects',
    waypointIndices: [2],
  },
  {
    label: 'Skills',
    href: '#skills',
    waypointIndices: [3],
  },
  {
    label: 'Education',
    href: '#education',
    waypointIndices: [4],
  },
  {
    label: 'Contact',
    href: '#contact',
    waypointIndices: [5],
  },
];

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof document === 'undefined') return 'dark';

    return document.documentElement.classList.contains('dark')
      ? 'dark'
      : 'light';
  });

  const mainRef = useRef<HTMLElement | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const [activeSectionIdx, setActiveSectionIdx] = useState(0);

  const [selectedProject, setSelectedProject] =
    useState<ProjectItem | null>(null);

  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  const anyOverlayOpen =
    Boolean(selectedProject) ||
    isResumeOpen ||
    isCommandOpen;

  const toggleTheme = useCallback(() => {
    setTheme((previous) => {
      const next = previous === 'dark' ? 'light' : 'dark';

      if (next === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }

      try {
        localStorage.setItem('jayanieca-theme', next);
      } catch {
        // Ignore browser storage restrictions.
      }

      return next;
    });
  }, []);

  const handleCopyEmail = useCallback(() => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard
        .writeText(PROFILE.email)
        .catch(() => {});
    }

    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2200);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === 'k'
      ) {
        event.preventDefault();
        setIsCommandOpen((previous) => !previous);
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  // Desktop smooth scrolling synchronized with ScrollTrigger.
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    const isDesktop = window.innerWidth >= 1024;

    if (prefersReducedMotion || !isDesktop) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (time) =>
        Math.min(1, 1.001 - Math.pow(2, -10 * time)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;
    setLenisInstance(lenis);

    const onScroll = () => ScrollTrigger.update();

    lenis.on('scroll', onScroll);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.off('scroll', onScroll);
      lenis.destroy();

      lenisRef.current = null;
      setLenisInstance(null);
    };
  }, []);

  // Pause background smooth scrolling while an overlay is open.
  useEffect(() => {
    const lenis = lenisRef.current;

    if (!lenis) return;

    if (anyOverlayOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [anyOverlayOpen]);

  const scrollToSection = (href: string) => {
    setIsMobileMenuOpen(false);
    scrollToTarget(href);
  };

  const handleCloseProject = useCallback(() => {
    setSelectedProject(null);
  }, []);

  return (
    <div className="min-h-screen bg-[#F5F7FB] dark:bg-[#080B12] text-[#0B1120] dark:text-[#EAF2FF] transition-colors duration-200">
      <AtmosphericCanvas
        theme={theme}
        activeSectionIdx={activeSectionIdx}
      />

      <ScrollProgressBar />
      <CursorSpotlight />

      <ScrollNavRail
        activeWaypointIdx={activeSectionIdx}
        hidden={anyOverlayOpen}
      />

      {/* Main navigation */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 dark:border-white/8 bg-[#F5F7FB]/85 dark:bg-[#080B12]/85 backdrop-blur-md">
        <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-4 lg:gap-8">
          <a
            href="#top"
            onClick={(event) => {
              event.preventDefault();
              scrollToSection('#top');
            }}
            className="group font-display text-lg font-bold tracking-tight text-slate-900 dark:text-[#EAF2FF] whitespace-nowrap shrink-0 transition-colors"
          >
            <span>
              {PROFILE.brand.replace('.exe', '')}
            </span>

            <span className="font-mono text-cyan-700 dark:text-[#00E5FF] transition-colors group-hover:text-violet-700 dark:group-hover:text-[#8B5CF6]">
              .exe
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-5 lg:gap-7"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                link.waypointIndices.includes(activeSectionIdx);

              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(event) => {
                    event.preventDefault();
                    scrollToSection(link.href);
                  }}
                  data-active={isActive ? 'true' : undefined}
                  className={`nav-link-underline text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-slate-950 dark:text-[#00E5FF]'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-[#00E5FF]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsCommandOpen(true)}
              className="hidden md:inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-white/12 bg-white dark:bg-[#131B29] text-xs font-mono text-slate-700 dark:text-slate-200 hover:border-cyan-500/50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Command className="w-3.5 h-3.5 text-cyan-700 dark:text-[#00E5FF]" />

              <span>Quick Search</span>

              <kbd className="text-[10px] text-slate-400">
                Ctrl+K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() =>
                setIsMobileMenuOpen((previous) => !previous)
              }
              aria-label={
                isMobileMenuOpen
                  ? 'Close navigation menu'
                  : 'Open navigation menu'
              }
              className="md:hidden w-10 h-10 rounded-xl border border-slate-200 dark:border-white/12 bg-white dark:bg-[#131B29] flex items-center justify-center"
            >
              {isMobileMenuOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute inset-x-0 top-full border-t border-b border-slate-200 dark:border-white/10 bg-white dark:bg-[#0D1320] px-6 py-4 space-y-3 shadow-xl">
            <div className="flex flex-col space-y-2">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.href}
                  type="button"
                  onClick={() => scrollToSection(link.href)}
                  className="text-left py-2 text-sm font-medium text-slate-700 dark:text-slate-200"
                >
                  {link.label}
                </button>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-200 dark:border-white/10 flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsCommandOpen(true);
                }}
                className="flex-1 py-2.5 px-3 rounded-xl border border-slate-200 dark:border-white/12 text-xs font-mono flex items-center justify-center gap-2"
              >
                <Command className="w-3.5 h-3.5" />
                <span>Command Palette</span>
              </button>

              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle light or dark mode"
                className="py-2.5 px-3 rounded-xl border border-slate-200 dark:border-white/12 text-xs font-mono flex items-center gap-1.5"
              >
                {theme === 'dark' ? (
                  <Sun className="w-3.5 h-3.5" />
                ) : (
                  <Moon className="w-3.5 h-3.5" />
                )}

                <span>
                  {theme === 'dark' ? 'Light' : 'Dark'}
                </span>
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Website sections */}
      <main
        ref={mainRef}
        id="top"
        className="relative z-10"
      >
        <ScrollTracingBeam
          containerRef={mainRef}
          onSectionChange={setActiveSectionIdx}
        />

        <HeroSection
          theme={theme}
          onToggleTheme={toggleTheme}
          onExploreProjects={() =>
            scrollToSection('#projects')
          }
          onOpenResume={() => setIsResumeOpen(true)}
          onContact={() => scrollToSection('#contact')}
        />

        <CircuitSectionDivider label="01 · ABOUT & EDUCATION" />
        <AboutBento />

        <CircuitSectionDivider label="02 · EXHIBITION WHEEL" />
        <ProjectsSection
          onSelectProject={setSelectedProject}
          selectedProjectId={selectedProject?.id ?? null}
        />

        <CircuitSectionDivider label="03 · TOOLCHAIN & CREDENTIALS" />
        <SkillsSection />
        <EducationTimeline />

        <CircuitSectionDivider label="04 · CONNECT" />
        <ContactFooter
          emailCopied={emailCopied}
          onCopyEmail={handleCopyEmail}
        />
      </main>

      {/* Modals */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={handleCloseProject}
        onSelectProject={setSelectedProject}
      />

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

      <CommandPalette
        isOpen={isCommandOpen}
        onClose={() => setIsCommandOpen(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenGuide={() => setIsGuideOpen(true)}
        onSelectProject={setSelectedProject}
        onCopyEmail={handleCopyEmail}
      />

      <PortfolioGuide
        isOpen={isGuideOpen}
        onToggle={setIsGuideOpen}
      />

      {/* Email copy notification */}
      {emailCopied && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed bottom-5 left-5 z-50 px-4 py-2.5 rounded-xl bg-slate-900 text-white dark:bg-[#00E5FF] dark:text-[#080B12] text-xs font-mono shadow-lg"
        >
          Copied {PROFILE.email}
        </div>
      )}
    </div>
  );
}