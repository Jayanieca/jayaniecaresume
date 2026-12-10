import {
  useState,
  useEffect,
  useRef,
  useCallback,
} from 'react';
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from 'motion/react';
import {
  Award,
  ExternalLink,
  GraduationCap,
  Maximize2,
  Minimize2,
  Move,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
  ShieldCheck,
} from 'lucide-react';

import { PROFILE } from '../data/portfolioData';

import ltVlsiImage from '../assets/certificate/lt-vlsi.webp.png';
import nptelHciImage from '../assets/certificate/nptel-hci.webp.png';
import azureAiImage from '../assets/certificate/azure-ai103.webp.png';
import claude101Image from '../assets/certificate/claude-101.webp.png';
import claudeFoundationsImage from '../assets/certificate/claude-ai-fluency-foundations.webp.png';
import claudeBuildersImage from '../assets/certificate/claude-ai-fluency-builders.webp.png';
import claudeCapabilitiesImage from '../assets/certificate/claude-ai-capabilities-limitations.webp.png';
import claudeEnterpriseImage from '../assets/certificate/claude-enterprise-deployment.webp.png';

import {
  GlowingSectionIndex,
  MaskRevealText,
  RevealBlock,
  ScrollParallaxHeadline,
  StaggeredTypography,
  TiltCard,
} from './MotionPrimitives';

export interface CredentialItem {
  id: string;
  title: string;
  issuer: string;
  programme?: string;
  type: string;
  date: string;
  grade?: string;
  classification?: string;
  award?: string;
  score?: string;
  duration?: string;
  assignments?: string;
  examScore?: string;
  credits?: number;
  issuedDate?: string;
  category: string;
  imagePath: string;
  verificationUrl?: string;
  note?: string;
}

export const CREDENTIALS: CredentialItem[] = [
  {
    id: 'lt-vlsi',
    title:
      'Certificate in VLSI Chip Design and Simulation for Industrial Applications',
    issuer: 'L&T EduTech',
    programme: 'CollegeConnect Programme',
    type: 'Certificate of Completion',
    date: 'May 25 to July 12, 2026',
    grade: 'A+',
    category: 'Electronics and VLSI',
    imagePath: ltVlsiImage,
  },
  {
    id: 'nptel-hci',
    title:
      'Design & Implementation of Human-Computer Interfaces',
    issuer: 'NPTEL — IIT Guwahati',
    type: 'NPTEL Online Certification',
    date: 'July–October 2026',
    score: '70%',
    duration: '12 weeks',
    assignments: '24.06/25',
    examScore: '45/75',
    category: 'Human-Computer Interaction',
    imagePath: nptelHciImage,
  },
  {
    id: 'azure-ai103',
    title:
      'Azure AI Apps and Agents Developer Associate (AI-103) Course',
    issuer: 'Ethnus — Codemithra',
    type: 'Certificate of Completion',
    date: 'May–July 2026',
    issuedDate: 'July 15, 2026',
    category: 'Artificial Intelligence and Cloud Computing',
    verificationUrl: 'https://ethnus.com/certverify',
    imagePath: azureAiImage,
    note:
      'This is an Ethnus course-completion certificate, not an independently earned official Microsoft certification.',
  },
  {
    id: 'claude-101',
    title: 'Claude 101',
    issuer: 'Claude Academy',
    type: 'Course-Completion Badge',
    date: 'December 1, 2026',
    category: 'AI Foundations',
    verificationUrl:
      'https://academy.claude.com/verify/81cb747cc1b2cacf6edbee3cf7733b75',
    imagePath: claude101Image,
  },
  {
    id: 'claude-ai-fluency-foundations',
    title: 'AI Fluency: Framework and foundations',
    issuer: 'Claude Academy',
    type: 'Course-Completion Badge',
    date: 'December 1, 2026',
    category: 'AI Fluency',
    verificationUrl:
      'https://academy.claude.com/verify/e865be9bba77d0804eaeda9289070dff',
    imagePath: claudeFoundationsImage,
  },
  {
    id: 'claude-ai-fluency-builders',
    title: 'AI Fluency for builders',
    issuer: 'Claude Academy',
    type: 'Course-Completion Badge',
    date: 'December 7, 2026',
    category: 'AI Fluency',
    verificationUrl:
      'https://academy.claude.com/verify/d7f3fc021ebd5ce17d2c84db957c0d5a',
    imagePath: claudeBuildersImage,
  },
  {
    id: 'claude-ai-capabilities-limitations',
    title: 'AI capabilities and limitations',
    issuer: 'Claude Academy',
    type: 'Course-Completion Badge',
    date: 'December 7, 2026',
    category: 'AI Capabilities',
    verificationUrl:
      'https://academy.claude.com/verify/fc849b58ce21d6c1afe41b8b4a4c9c0e',
    imagePath: claudeCapabilitiesImage,
  },
  {
    id: 'claude-enterprise-deployment',
    title:
      'Deploying Claude Enterprise with confidence: The five decisions that shape your rollout',
    issuer: 'Claude Academy',
    type: 'Course-Completion Badge',
    date: 'December 7, 2026',
    category: 'Enterprise Deployment',
    verificationUrl:
      'https://academy.claude.com/verify/ec9449a1d2ad32605844c7b16c57ef95',
    imagePath: claudeEnterpriseImage,
  },
];

export function EducationTimeline() {
  const prefersReducedMotion = useReducedMotion();

  const [selectedCredential, setSelectedCredential] =
    useState<CredentialItem | null>(null);

  const [zoomLevel, setZoomLevel] = useState<number>(1);

  const [pan, setPan] = useState<{
    x: number;
    y: number;
  }>({
    x: 0,
    y: 0,
  });

  const [isDragging, setIsDragging] = useState<boolean>(false);

  const [dragStart, setDragStart] = useState<{
    x: number;
    y: number;
  }>({
    x: 0,
    y: 0,
  });

  const [isFullscreen, setIsFullscreen] =
    useState<boolean>(false);

  const imageContainerRef =
    useRef<HTMLDivElement | null>(null);
  const closeButtonRef =
    useRef<HTMLButtonElement | null>(null);
  const previousFocusRef =
    useRef<HTMLElement | null>(null);

  const featured = CREDENTIALS.slice(0, 3);
  const badges = CREDENTIALS.slice(3);

  const openCredentialModal = useCallback(
    (credential: CredentialItem) => {
      previousFocusRef.current =
        document.activeElement as HTMLElement | null;
      setSelectedCredential(credential);
      setZoomLevel(1);
      setPan({ x: 0, y: 0 });
      setIsDragging(false);
      setIsFullscreen(false);
    },
    [],
  );

  const closeCredentialModal = useCallback(() => {
    setSelectedCredential(null);
    setZoomLevel(1);
    setPan({ x: 0, y: 0 });
    setIsDragging(false);
    setIsFullscreen(false);
    const toRestore = previousFocusRef.current;
    previousFocusRef.current = null;
    if (toRestore && typeof toRestore.focus === 'function') {
      window.setTimeout(() => {
        toRestore.focus({ preventScroll: true });
      }, 40);
    }
  }, []);

  const handleZoomIn = useCallback(() => {
    setZoomLevel((previous) =>
      Math.min(previous + 0.5, 3)
    );
  }, []);

  const handleZoomOut = useCallback(() => {
    setZoomLevel((previous) => {
      const next = Math.max(previous - 0.5, 1);

      if (next === 1) {
        setPan({ x: 0, y: 0 });
      }

      return next;
    });
  }, []);

  const handleResetZoom = useCallback(() => {
    setZoomLevel(1);
    setPan({ x: 0, y: 0 });
  }, []);

  useEffect(() => {
    if (!selectedCredential) return;
    const timer = window.setTimeout(() => {
      closeButtonRef.current?.focus({ preventScroll: true });
    }, 40);
    return () => window.clearTimeout(timer);
  }, [selectedCredential]);

  useEffect(() => {
    if (!selectedCredential) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (isFullscreen) {
          setIsFullscreen(false);
        } else {
          closeCredentialModal();
        }
      } else if (
        event.key === '+' ||
        event.key === '='
      ) {
        handleZoomIn();
      } else if (
        event.key === '-' ||
        event.key === '_'
      ) {
        handleZoomOut();
      } else if (event.key === '0') {
        handleResetZoom();
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [
    selectedCredential,
    isFullscreen,
    closeCredentialModal,
    handleZoomIn,
    handleZoomOut,
    handleResetZoom,
  ]);

  const handleMouseDown = (event: React.MouseEvent) => {
    if (zoomLevel <= 1) return;

    event.preventDefault();
    setIsDragging(true);

    setDragStart({
      x: event.clientX - pan.x,
      y: event.clientY - pan.y,
    });
  };

  const handleMouseMove = (event: React.MouseEvent) => {
    if (!isDragging || zoomLevel <= 1) return;

    event.preventDefault();

    setPan({
      x: event.clientX - dragStart.x,
      y: event.clientY - dragStart.y,
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (event: React.TouchEvent) => {
    if (
      zoomLevel <= 1 ||
      event.touches.length !== 1
    ) {
      return;
    }

    setIsDragging(true);

    setDragStart({
      x: event.touches[0].clientX - pan.x,
      y: event.touches[0].clientY - pan.y,
    });
  };

  const handleTouchMove = (event: React.TouchEvent) => {
    if (
      !isDragging ||
      zoomLevel <= 1 ||
      event.touches.length !== 1
    ) {
      return;
    }

    setPan({
      x: event.touches[0].clientX - dragStart.x,
      y: event.touches[0].clientY - dragStart.y,
    });
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  return (
    <section
      id="education"
      className="py-20 md:py-26 relative"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section header */}
        <StaggeredTypography className="mb-12 max-w-3xl">
          <GlowingSectionIndex
            number="04"
            label="EDUCATION & CERTIFICATIONS"
          />

          <ScrollParallaxHeadline shiftX={16}>
            <MaskRevealText delay={0.04}>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 dark:text-[#EAF2FF] [text-wrap:balance]">
                Continuous learning across artificial
                intelligence, electronics and human-computer
                interaction.
              </h2>
            </MaskRevealText>
          </ScrollParallaxHeadline>
        </StaggeredTypography>

        {/* Academic profile */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12">
          <div className="lg:col-span-12 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#131B29] p-6 md:p-7 flex flex-col justify-between shadow-sm">
            <div className="flex items-center gap-2.5 text-xs font-mono text-cyan-700 dark:text-[#00E5FF] mb-3 font-semibold">
              <GraduationCap className="w-4 h-4" />
              <span>ACADEMIC PROFILE</span>
            </div>

            <div>
              <h3 className="text-lg md:text-xl font-semibold text-slate-900 dark:text-[#EAF2FF]">
                {PROFILE.institution}
              </h3>

              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                {PROFILE.role} · {PROFILE.year}
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-200 dark:border-white/10 flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
              <span>Expected Graduation</span>

              <span className="text-slate-900 dark:text-[#EAF2FF] font-semibold">
                {PROFILE.graduationYear}
              </span>
            </div>
          </div>
        </div>

        {/* Featured certificates */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-[#EAF2FF] flex items-center gap-2">
              <Award className="w-5 h-5 text-cyan-600 dark:text-[#00E5FF]" />
              <span>
                Featured Industry &amp; University
                Certifications
              </span>
            </h3>

            <span className="text-xs font-mono text-slate-500 dark:text-slate-400 hidden sm:inline">
              Click any certificate to inspect full document
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featured.map((cert, index) => (
              <RevealBlock
                key={cert.id}
                delay={index * 0.06}
                className="flex"
              >
                <button
                  type="button"
                  onClick={() => openCredentialModal(cert)}
                  aria-label={`Inspect ${cert.title} certificate from ${cert.issuer}`}
                  className="w-full h-full cursor-pointer group text-left rounded-2xl focus-visible:outline-2 focus-visible:outline-cyan-500"
                >
                  <TiltCard className="w-full h-full gradient-border-card rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#131B29] p-5 md:p-6 flex flex-col justify-between group-hover:border-cyan-500/50 group-hover:shadow-lg transition-all">
                    <div>
                      <div className="relative w-full aspect-[16/11] rounded-xl overflow-hidden mb-4 bg-slate-100 dark:bg-[#070B14] border border-slate-200/90 dark:border-white/10 flex items-center justify-center group-hover:border-cyan-500/40 transition-colors shadow-inner">
                        <img
                          src={cert.imagePath}
                          alt={`${cert.title} certificate document preview`}
                          loading="lazy"
                          className="w-full h-full object-contain p-1.5 transition-transform duration-300 group-hover:scale-[1.03]"
                        />

                        <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-3">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono font-semibold bg-cyan-500 text-slate-950 shadow-lg">
                            <ZoomIn className="w-3.5 h-3.5" />
                            <span>Inspect Document</span>
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2 mb-2 text-xs font-mono">
                        <span className="text-cyan-700 dark:text-[#00E5FF] font-semibold truncate">
                          {cert.issuer}
                        </span>

                        <span className="text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
                          {cert.date}
                        </span>
                      </div>

                      <h4 className="text-base font-semibold text-slate-900 dark:text-[#EAF2FF] leading-snug group-hover:text-cyan-600 dark:group-hover:text-[#00E5FF] transition-colors">
                        {cert.title}
                      </h4>

                      <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
                        {cert.grade && (
                          <span className="px-2 py-0.5 rounded-lg text-[11px] font-mono bg-cyan-500/10 text-cyan-700 dark:text-[#00E5FF] border border-cyan-500/30 font-bold">
                            Grade: {cert.grade}
                          </span>
                        )}

                        {cert.classification && (
                          <span className="px-2 py-0.5 rounded-lg text-[11px] font-mono bg-violet-500/10 text-violet-700 dark:text-[#8B5CF6] border border-violet-500/30 font-semibold">
                            {cert.classification}
                          </span>
                        )}

                        {cert.award && (
                          <span className="px-2 py-0.5 rounded-lg text-[11px] font-mono bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/30 font-bold">
                            {cert.award}
                          </span>
                        )}

                        {cert.score && (
                          <span className="px-2 py-0.5 rounded-lg text-[11px] font-mono bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 font-semibold">
                            Score: {cert.score}
                          </span>
                        )}

                        <span className="px-2 py-0.5 rounded-lg text-[11px] font-mono bg-slate-100 dark:bg-[#0A101C] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/10 truncate">
                          {cert.category}
                        </span>
                      </div>
                    </div>

                    <div className="mt-5 pt-3.5 border-t border-slate-200 dark:border-white/10 flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1 text-[11px]">
                        <ShieldCheck className="w-3.5 h-3.5 text-cyan-600 dark:text-[#00E5FF]" />
                        <span>Public-Safe</span>
                      </span>

                      <span className="text-cyan-600 dark:text-[#00E5FF] group-hover:translate-x-0.5 transition-transform font-medium">
                        View Credential →
                      </span>
                    </div>
                  </TiltCard>
                </button>
              </RevealBlock>
            ))}
          </div>
        </div>

        {/* Claude Academy badges */}
        <div className="mt-12">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-[#EAF2FF] flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-violet-500" />
              <span>Claude Academy Badges</span>
            </h3>

            <span className="text-xs font-mono text-slate-500 dark:text-slate-400 hidden sm:inline">
              Verified Anthropic Claude credentials
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {badges.map((badge, index) => (
              <RevealBlock
                key={badge.id}
                delay={index * 0.04}
                className="flex"
              >
                <button
                  type="button"
                  onClick={() => openCredentialModal(badge)}
                  aria-label={`Inspect ${badge.title} badge from ${badge.issuer}`}
                  className="w-full h-full cursor-pointer group text-left rounded-xl focus-visible:outline-2 focus-visible:outline-violet-500"
                >
                  <TiltCard className="w-full h-full gradient-border-card rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#131B29] p-3.5 flex flex-col justify-between group-hover:border-violet-500/50 group-hover:shadow-md transition-all">
                    <div>
                      <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden mb-3 bg-slate-100/80 dark:bg-[#070B14] border border-slate-200/80 dark:border-white/10 flex items-center justify-center p-1 group-hover:border-violet-500/40 transition-colors shadow-inner">
                        <img
                          src={badge.imagePath}
                          alt={`${badge.title} badge preview`}
                          loading="lazy"
                          className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                        />

                        <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-2">
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-mono font-semibold bg-violet-500 text-white shadow-md">
                            <ZoomIn className="w-3 h-3" />
                            <span>Inspect</span>
                          </span>
                        </div>
                      </div>

                      <div className="text-[10px] font-mono text-violet-600 dark:text-[#8B5CF6] mb-1 font-semibold truncate">
                        {badge.issuer}
                      </div>

                      <h4 className="text-xs font-semibold text-slate-900 dark:text-[#EAF2FF] leading-snug group-hover:text-violet-600 dark:group-hover:text-[#8B5CF6] transition-colors line-clamp-2">
                        {badge.title}
                      </h4>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-slate-200 dark:border-white/10 flex items-center justify-between text-[10px] font-mono text-slate-500 dark:text-slate-400">
                      <span>{badge.date}</span>

                      <span className="text-violet-600 dark:text-[#8B5CF6] font-medium group-hover:translate-x-0.5 transition-transform">
                        Verify ↗
                      </span>
                    </div>
                  </TiltCard>
                </button>
              </RevealBlock>
            ))}
          </div>
        </div>

        {/* Certificate viewer */}
        <AnimatePresence>
          {selectedCredential && (
            <motion.div
              key="credential-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="credential-modal-title"
              data-lenis-prevent
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-slate-950/85 dark:bg-[#03060C]/90 backdrop-blur-xl flex items-center justify-center p-2 sm:p-4 md:p-6"
              onClick={closeCredentialModal}
            >
              <motion.div
                initial={{
                  opacity: 0,
                  scale: 0.95,
                  y: 12,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  scale: 0.95,
                  y: 12,
                }}
                transition={{
                  duration: 0.2,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`${
                  isFullscreen
                    ? 'fixed inset-0 z-[60] w-screen h-screen max-w-none max-h-none rounded-none border-0'
                    : 'relative w-full max-w-4xl max-h-[92vh] rounded-2xl md:rounded-3xl border border-slate-200 dark:border-white/15'
                } bg-white dark:bg-[#0B101D] shadow-2xl overflow-hidden flex flex-col transition-all duration-200`}
                onClick={(event) => event.stopPropagation()}
              >
                {/* Viewer controls */}
                <div className="px-5 py-3.5 border-b border-slate-200 dark:border-white/10 flex items-center justify-between gap-3 shrink-0 bg-slate-50/80 dark:bg-[#0D1424]/80 backdrop-blur-md">
                  <div className="min-w-0 pr-2">
                    <span className="text-xs font-mono text-cyan-700 dark:text-[#00E5FF] font-semibold flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5" />

                      <span>
                        {selectedCredential.issuer}
                      </span>

                      <span className="text-slate-400">
                        ·
                      </span>

                      <span className="text-slate-500 dark:text-slate-400 font-normal">
                        {selectedCredential.date}
                      </span>
                    </span>

                    <h3
                      id="credential-modal-title"
                      className="text-sm sm:text-base font-semibold text-slate-900 dark:text-[#EAF2FF] truncate mt-0.5"
                    >
                      {selectedCredential.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <div className="hidden sm:flex items-center gap-1 px-2.5 py-1 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#131B29] text-xs font-mono text-slate-600 dark:text-slate-300">
                      <span>
                        {Math.round(zoomLevel * 100)}%
                      </span>

                      {zoomLevel > 1 && (
                        <button
                          type="button"
                          onClick={handleResetZoom}
                          title="Reset zoom (0)"
                          aria-label="Reset zoom"
                          className="hover:text-cyan-600 dark:hover:text-[#00E5FF] ml-1 p-0.5 cursor-pointer"
                        >
                          <RotateCcw className="w-3 h-3" />
                        </button>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={handleZoomOut}
                      disabled={zoomLevel <= 1}
                      title="Zoom Out (-)"
                      aria-label="Zoom out certificate image"
                      className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl border border-slate-200 dark:border-white/12 bg-white dark:bg-[#131B29] flex items-center justify-center text-slate-700 dark:text-slate-200 hover:border-cyan-500/50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    >
                      <ZoomOut className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={handleZoomIn}
                      disabled={zoomLevel >= 3}
                      title="Zoom In (+)"
                      aria-label="Zoom in certificate image"
                      className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl border border-slate-200 dark:border-white/12 bg-white dark:bg-[#131B29] flex items-center justify-center text-slate-700 dark:text-slate-200 hover:border-cyan-500/50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    >
                      <ZoomIn className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setIsFullscreen(
                          (previous) => !previous,
                        )
                      }
                      title={
                        isFullscreen
                          ? 'Exit Fullscreen'
                          : 'Fullscreen View'
                      }
                      aria-label="Toggle fullscreen viewing"
                      className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl border border-slate-200 dark:border-white/12 bg-white dark:bg-[#131B29] flex items-center justify-center text-slate-700 dark:text-slate-200 hover:border-cyan-500/50 transition-colors"
                    >
                      {isFullscreen ? (
                        <Minimize2 className="w-4 h-4" />
                      ) : (
                        <Maximize2 className="w-4 h-4" />
                      )}
                    </button>

                    <button
                      ref={closeButtonRef}
                      type="button"
                      onClick={closeCredentialModal}
                      title="Close viewer (Esc)"
                      aria-label="Close modal"
                      className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl border border-slate-200 dark:border-white/12 bg-white dark:bg-[#131B29] flex items-center justify-center text-slate-700 dark:text-slate-200 hover:border-red-500/50 hover:text-red-500 transition-colors ml-1 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Viewer body */}
                <div
                  data-lenis-prevent
                  className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6"
                >
                  <div
                    ref={imageContainerRef}
                    onMouseDown={handleMouseDown}
                    onMouseMove={handleMouseMove}
                    onMouseUp={handleMouseUp}
                    onMouseLeave={handleMouseUp}
                    onTouchStart={handleTouchStart}
                    onTouchMove={handleTouchMove}
                    onTouchEnd={handleTouchEnd}
                    className={`relative w-full rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-[#05080E] flex items-center justify-center p-3 sm:p-6 overflow-hidden select-none shadow-inner ${
                      isFullscreen
                        ? 'min-h-[75vh]'
                        : 'min-h-[380px] md:min-h-[460px]'
                    } ${
                      zoomLevel > 1
                        ? isDragging
                          ? 'cursor-grabbing'
                          : 'cursor-grab'
                        : 'cursor-zoom-in'
                    }`}
                    onClick={() => {
                      if (zoomLevel === 1) {
                        setZoomLevel(1.8);
                      }
                    }}
                  >
                    <div className="absolute inset-0 lab-grid-bg opacity-20 pointer-events-none" />

                    {zoomLevel > 1 && (
                      <div className="absolute top-3 left-3 z-10 pointer-events-none inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-mono bg-slate-900/80 text-cyan-400 backdrop-blur-md border border-cyan-500/30">
                        <Move className="w-3 h-3" />
                        <span>
                          Drag to pan · Esc to exit
                        </span>
                      </div>
                    )}

                    <div
                      style={{
                        transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoomLevel})`,
                        transformOrigin: 'center center',
                        transition: isDragging
                          ? 'none'
                          : 'transform 0.15s ease-out',
                      }}
                      className="max-w-full max-h-full flex items-center justify-center"
                    >
                      <img
                        src={selectedCredential.imagePath}
                        alt={`${selectedCredential.title} official certificate issued by ${selectedCredential.issuer}`}
                        className={`max-w-full object-contain rounded-lg shadow-2xl border border-slate-200/80 dark:border-white/10 ${
                          isFullscreen
                            ? 'max-h-[82vh]'
                            : 'max-h-[58vh] md:max-h-[64vh]'
                        }`}
                        draggable={false}
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/8 bg-slate-50 dark:bg-[#0D1424] text-xs font-mono text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-cyan-600 dark:text-[#00E5FF]" />
                      <span>
                        Original aspect ratio preserved ·
                        High-resolution public-safe record
                      </span>
                    </span>

                    <span className="text-[11px] text-slate-400">
                      Use zoom &amp; pan controls to inspect
                      details
                    </span>
                  </div>

                  {/* Credential details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 text-xs font-mono">
                    <div className="p-3.5 rounded-xl border border-slate-200 dark:border-white/8 bg-slate-50 dark:bg-[#131B29]">
                      <div className="text-slate-400">
                        Credential Type
                      </div>

                      <div className="mt-1 font-semibold text-slate-900 dark:text-[#EAF2FF]">
                        {selectedCredential.type}
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl border border-slate-200 dark:border-white/8 bg-slate-50 dark:bg-[#131B29]">
                      <div className="text-slate-400">
                        Course / Issue Period
                      </div>

                      <div className="mt-1 font-semibold text-slate-900 dark:text-[#EAF2FF]">
                        {selectedCredential.date}
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl border border-slate-200 dark:border-white/8 bg-slate-50 dark:bg-[#131B29]">
                      <div className="text-slate-400">
                        Domain Category
                      </div>

                      <div className="mt-1 font-semibold text-slate-900 dark:text-[#EAF2FF]">
                        {selectedCredential.category}
                      </div>
                    </div>

                    {selectedCredential.grade && (
                      <div className="p-3.5 rounded-xl border border-slate-200 dark:border-white/8 bg-slate-50 dark:bg-[#131B29]">
                        <div className="text-slate-400">
                          Achieved Grade
                        </div>

                        <div className="mt-1 font-semibold text-cyan-600 dark:text-[#00E5FF]">
                          {selectedCredential.grade}
                          {selectedCredential.classification
                            ? ` (${selectedCredential.classification})`
                            : ''}
                        </div>
                      </div>
                    )}

                    {(selectedCredential.award || selectedCredential.score) && (
                      <div className="p-3.5 rounded-xl border border-slate-200 dark:border-white/8 bg-slate-50 dark:bg-[#131B29]">
                        <div className="text-slate-400">
                          {selectedCredential.award ? 'Award Standing' : 'Consolidated Score'}
                        </div>

                        <div className="mt-1 font-semibold text-amber-500">
                          {selectedCredential.award && selectedCredential.score
                            ? `${selectedCredential.award} (Score: ${selectedCredential.score})`
                            : selectedCredential.award || selectedCredential.score}
                        </div>
                      </div>
                    )}

                    {selectedCredential.duration && (
                      <div className="p-3.5 rounded-xl border border-slate-200 dark:border-white/8 bg-slate-50 dark:bg-[#131B29]">
                        <div className="text-slate-400">
                          {selectedCredential.credits !== undefined
                            ? 'Duration & Credits'
                            : 'Course Duration'}
                        </div>

                        <div className="mt-1 font-semibold text-slate-900 dark:text-[#EAF2FF]">
                          {selectedCredential.duration}
                          {selectedCredential.credits !== undefined
                            ? ` · ${selectedCredential.credits} Academic Credits`
                            : ''}
                        </div>
                      </div>
                    )}

                    {selectedCredential.assignments && (
                      <div className="p-3.5 rounded-xl border border-slate-200 dark:border-white/8 bg-slate-50 dark:bg-[#131B29]">
                        <div className="text-slate-400">
                          Online Assignments
                        </div>

                        <div className="mt-1 font-semibold text-slate-900 dark:text-[#EAF2FF]">
                          {selectedCredential.assignments}
                        </div>
                      </div>
                    )}

                    {selectedCredential.examScore && (
                      <div className="p-3.5 rounded-xl border border-slate-200 dark:border-white/8 bg-slate-50 dark:bg-[#131B29]">
                        <div className="text-slate-400">
                          Proctored Examination
                        </div>

                        <div className="mt-1 font-semibold text-slate-900 dark:text-[#EAF2FF]">
                          {selectedCredential.examScore}
                        </div>
                      </div>
                    )}
                  </div>

                  {selectedCredential.note && (
                    <div className="p-4 rounded-xl border border-amber-500/30 bg-amber-500/5 text-xs text-amber-700 dark:text-amber-300 font-mono leading-relaxed">
                      {selectedCredential.note}
                    </div>
                  )}

                  {selectedCredential.verificationUrl && (
                    <div className="pt-1 pb-2">
                      <a
                        href={
                          selectedCredential.verificationUrl
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-semibold bg-cyan-600 text-white hover:bg-cyan-500 dark:bg-[#00E5FF] dark:text-[#080B12] dark:hover:bg-[#33EAFF] shadow-lg transition-colors"
                      >
                        <span>
                          Verify Credential on Official Portal
                        </span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}