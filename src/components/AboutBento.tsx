import { motion, useReducedMotion } from 'motion/react';
import { Cpu, Layers, Compass, GraduationCap } from 'lucide-react';
import {
  GlowingSectionIndex,
  MaskRevealText,
  RevealBlock,
  ScrollParallaxHeadline,
  ScrollZoomFrame,
  StaggeredTypography,
  TiltCard,
} from './MotionPrimitives';
import { PROFILE } from '../data/portfolioData';

const ENGINEERING_DOMAINS = [
  {
    index: '01',
    title: 'Electronics & Embedded Systems',
    detail:
      'Sensor fusion on ESP32 and Raspberry Pi, analog signal conditioning, MOSFET power switching, and KiCad PCB layout.',
  },
  {
    index: '02',
    title: 'Artificial Intelligence',
    detail:
      'Real-time hand landmark tracking with MediaPipe and OpenCV, computer vision detection, and predictive prioritization models.',
  },
  {
    index: '03',
    title: 'Quantum Computing',
    detail:
      'Qiskit quantum feature maps and kernel classification pipelines benchmarked against classical security baselines.',
  },
  {
    index: '04',
    title: 'Software Engineering',
    detail:
      'Offline-first Kotlin and Jetpack Compose Android utilities alongside asynchronous FastAPI, PostgreSQL, and TimescaleDB backends.',
  },
];

export function AboutBento() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="about" className="py-20 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <StaggeredTypography className="mb-12 max-w-2xl">
          <GlowingSectionIndex number="01" label="About & Engineering Domains" />
          <ScrollParallaxHeadline shiftX={14}>
            <MaskRevealText delay={0.05}>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 dark:text-[#EAF2FF] [text-wrap:balance]">
                Engineering across physical circuits and intelligent software.
              </h2>
            </MaskRevealText>
          </ScrollParallaxHeadline>
        </StaggeredTypography>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          {/* Row 1 Card 1: Primary Academic Foundation */}
          <ScrollZoomFrame className="md:col-span-7 flex">
            <TiltCard className="w-full h-full gradient-border-card rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#131B29] p-7 md:p-8 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center gap-2.5 text-slate-500 dark:text-slate-400 text-xs font-mono mb-4">
                  <GraduationCap className="w-4 h-4 text-cyan-700 dark:text-[#00E5FF]" />
                  <span>Academic Foundation</span>
                </div>
                <h3 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-[#EAF2FF] mb-3">
                  {PROFILE.role}
                </h3>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                  Undergraduate coursework and independent lab projects bridging low-level electronics, VLSI simulation, embedded prototyping, and modern machine intelligence.
                </p>
              </div>

              <div className="pt-5 border-t border-slate-200/85 dark:border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                <div>
                  <div className="text-xs font-mono text-slate-500 dark:text-slate-400 mb-1">
                    Institution
                  </div>
                  <div className="font-medium text-slate-900 dark:text-[#EAF2FF]">
                    {PROFILE.institution}
                  </div>
                </div>
                <div>
                  <div className="text-xs font-mono text-slate-500 dark:text-slate-400 mb-1">
                    Standing
                  </div>
                  <div className="font-medium text-slate-900 dark:text-[#EAF2FF]">
                    {PROFILE.year}
                  </div>
                </div>
                <div>
                  <div className="text-xs font-mono text-slate-500 dark:text-slate-400 mb-1">
                    Graduation
                  </div>
                  <div className="font-medium font-mono tabular-nums text-cyan-700 dark:text-[#00E5FF]">
                    {PROFILE.graduationYear}
                  </div>
                </div>
              </div>
            </TiltCard>
          </ScrollZoomFrame>

          {/* Row 1 Card 2: Multidisciplinary Approach (aligned height with Card 1) */}
          <ScrollZoomFrame className="md:col-span-5 flex">
            <TiltCard className="w-full h-full gradient-border-card rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#131B29] p-7 md:p-8 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center gap-2.5 text-slate-500 dark:text-slate-400 text-xs font-mono mb-4">
                  <Cpu className="w-4 h-4 text-violet-700 dark:text-[#8B5CF6]" />
                  <span>Engineering Philosophy</span>
                </div>
                <h3 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-[#EAF2FF] mb-3">
                  From signal acquisition to deployment.
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  I prefer building end-to-end systems where hardware constraints inform software architecture—whether amplifying cardiac waveforms into MATLAB FFT spectra, routing custom KiCad PCBs, or structuring TimescaleDB schemas.
                </p>
              </div>
              <div className="pt-5 border-t border-slate-200/85 dark:border-white/10 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-slate-500 dark:text-slate-400">
                <span>Hardware Prototyping</span>
                <span aria-hidden="true">·</span>
                <span>Signal Processing</span>
                <span aria-hidden="true">·</span>
                <span>Full-Stack Systems</span>
              </div>
            </TiltCard>
          </ScrollZoomFrame>

          {/* Row 2 Card 3: Core Engineering Domains 2x2 Grid */}
          <RevealBlock delay={0.06} className="md:col-span-8 flex">
            <TiltCard className="w-full h-full gradient-border-card rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#131B29] p-7 md:p-8 flex flex-col justify-between">
              <div className="flex items-center gap-2.5 text-slate-500 dark:text-slate-400 text-xs font-mono mb-6">
                <Compass className="w-4 h-4 text-cyan-700 dark:text-[#00E5FF]" />
                <span>Engineering Domains</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                {ENGINEERING_DOMAINS.map((item, idx) => (
                  <motion.div
                    key={item.title}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.42,
                      delay: idx * 0.05,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="group/exp pt-4 border-t border-slate-200/85 dark:border-white/10 hover:border-cyan-500/60 dark:hover:border-[#00E5FF]/60 transition-colors flex flex-col gap-1.5"
                  >
                    <div className="flex items-baseline gap-2.5">
                      <span className="text-[11px] font-mono tabular-nums text-cyan-700 dark:text-[#00E5FF]">
                        {item.index}
                      </span>
                      <h4 className="text-base font-medium text-slate-900 dark:text-[#EAF2FF] group-hover/exp:text-cyan-700 dark:group-hover/exp:text-[#00E5FF] transition-colors">
                        {item.title}
                      </h4>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {item.detail}
                    </p>
                  </motion.div>
                ))}
              </div>
            </TiltCard>
          </RevealBlock>

          {/* Row 2 Card 4: Multidisciplinary Lab Breadth (aligned height with Card 3) */}
          <ScrollZoomFrame className="md:col-span-4 flex">
            <TiltCard className="w-full h-full gradient-border-card rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#131B29] p-7 md:p-8 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center gap-2.5 text-slate-500 dark:text-slate-400 text-xs font-mono mb-6">
                  <Layers className="w-4 h-4 text-violet-700 dark:text-[#8B5CF6]" />
                  <span>Lab Breadth</span>
                </div>
                <div className="space-y-4">
                  <div className="flex items-baseline justify-between border-b border-slate-200/75 dark:border-white/8 pb-3">
                    <span className="text-sm text-slate-600 dark:text-slate-300">
                      Hardware &amp; Software Builds
                    </span>
                    <span className="font-mono text-lg font-semibold tabular-nums text-slate-900 dark:text-[#EAF2FF]">
                      10
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between border-b border-slate-200/75 dark:border-white/8 pb-3">
                    <span className="text-sm text-slate-600 dark:text-slate-300">
                      Technical Capability Areas
                    </span>
                    <span className="font-mono text-lg font-semibold tabular-nums text-slate-900 dark:text-[#EAF2FF]">
                      06
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-sm text-slate-600 dark:text-slate-300">
                      Verified Credentials
                    </span>
                    <span className="font-mono text-lg font-semibold tabular-nums text-cyan-700 dark:text-[#00E5FF]">
                      08
                    </span>
                  </div>
                </div>
              </div>
              <p className="pt-5 border-t border-slate-200/85 dark:border-white/10 text-xs font-mono text-slate-500 dark:text-slate-400">
                Silicon · Firmware · AI · Quantum · Cloud
              </p>
            </TiltCard>
          </ScrollZoomFrame>
        </div>
      </div>
    </section>
  );
}
