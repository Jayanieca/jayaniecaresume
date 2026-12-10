import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Copy, Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { scrollToTarget } from '../lib/smoothScroll';
import {
  GlowingSectionIndex,
  MagneticButton,
  MaskRevealText,
  ScrollParallaxHeadline,
  ScrollZoomFrame,
  StaggeredLine,
  StaggeredTypography,
  TiltCard,
} from './MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

interface ContactFooterProps {
  emailCopied: boolean;
  onCopyEmail: () => void;
}

export function ContactFooter({ emailCopied, onCopyEmail }: ContactFooterProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const ambientBloomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const bloomEl = ambientBloomRef.current;
    if (!sectionEl || !bloomEl) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 768px)', () => {
      const tween = gsap.fromTo(
        bloomEl,
        { scale: 0.65, opacity: 0.25 },
        {
          scale: 1.12,
          opacity: 0.95,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionEl,
            start: 'top 90%',
            end: 'center 55%',
            scrub: 0.5,
          },
        }
      );

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <>
      <section ref={sectionRef} id="contact" className="relative py-20 md:py-28 overflow-hidden">
        {/* Expanding Ambient Glow */}
        <div
          ref={ambientBloomRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 mx-auto w-[760px] h-[380px] rounded-full will-change-transform"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(0, 229, 255, 0.14) 0%, rgba(139, 92, 246, 0.11) 46%, transparent 74%)',
            filter: 'blur(36px)',
          }}
        />

        <div className="relative z-10 max-w-[1200px] mx-auto px-6">
          <ScrollZoomFrame>
            <TiltCard className="gradient-border-card rounded-2xl border border-slate-200 dark:border-white/10 bg-white/95 dark:bg-[#131B29]/95 backdrop-blur-md p-8 md:p-12 lg:p-14">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                <StaggeredTypography className="lg:col-span-7">
                  <GlowingSectionIndex
                    number="05"
                    label="CONNECT"
                  />

                  <ScrollParallaxHeadline shiftX={14}>
                    <MaskRevealText delay={0.05}>
                      <h2 className="text-[32px] font-black uppercase tracking-wide leading-tight text-slate-900 dark:text-[#EAF2FF]">
                        CONTACT
                      </h2>
                    </MaskRevealText>
                  </ScrollParallaxHeadline>

                  <StaggeredLine>
                    <p className="mt-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                      Open to engineering collaborations, research, and
                      internships. Reach out directly via email or explore
                      my repositories and professional updates on GitHub
                      and LinkedIn.
                    </p>
                  </StaggeredLine>
                </StaggeredTypography>

                <div className="lg:col-span-5 flex flex-col gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl text-sm font-medium bg-slate-900 text-white dark:bg-[#00E5FF] dark:text-[#080B12] hover:opacity-95 hover:-translate-y-0.5 shadow-[0_12px_30px_-12px_rgba(0,229,255,0.4)] transition-all"
                    >
                      <Mail className="w-4 h-4 shrink-0" />
                      <span>{PROFILE.email}</span>
                    </a>
                    <MagneticButton
                      onClick={onCopyEmail}
                      ariaLabel="Copy email address"
                      className="h-[46px] px-4 rounded-xl border border-slate-200 dark:border-white/12 bg-slate-50 dark:bg-[#0B111E] text-xs font-mono text-slate-700 dark:text-slate-200 inline-flex items-center gap-2 hover:border-cyan-500/50 transition-colors cursor-pointer"
                    >
                      {emailCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-cyan-700 dark:text-[#00E5FF]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </MagneticButton>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-slate-200 dark:border-white/12 bg-slate-50 dark:bg-[#0B111E] text-sm font-medium text-slate-800 dark:text-[#EAF2FF] hover:border-cyan-500/50 hover:-translate-y-0.5 transition-all"
                    >
                      <Github className="w-4 h-4" />
                      <span>GitHub</span>
                    </a>
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-slate-200 dark:border-white/12 bg-slate-50 dark:bg-[#0B111E] text-sm font-medium text-slate-800 dark:text-[#EAF2FF] hover:border-cyan-500/50 hover:-translate-y-0.5 transition-all"
                    >
                      <Linkedin className="w-4 h-4" />
                      <span>LinkedIn</span>
                    </a>
                  </div>
                </div>
              </div>
            </TiltCard>
          </ScrollZoomFrame>
        </div>
      </section>

      <footer className="border-t border-slate-200/80 dark:border-white/8 py-8">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex flex-wrap items-center gap-2 font-mono">
            <span className="text-slate-900 dark:text-[#EAF2FF] font-semibold">{PROFILE.brand}</span>
            <span aria-hidden="true">·</span>
            <span>{PROFILE.footerNote}</span>
          </div>

          <button
            type="button"
            onClick={() => scrollToTarget(0)}
            className="inline-flex items-center gap-1.5 font-mono hover:text-slate-900 dark:hover:text-[#EAF2FF] transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </footer>
    </>
  );
}
