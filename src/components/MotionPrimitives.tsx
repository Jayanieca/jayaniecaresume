import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';

gsap.registerPlugin(ScrollTrigger);

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] z-50 origin-left bg-gradient-to-r from-[#0284C7] via-[#00E5FF] to-[#8B5CF6]"
      style={{ scaleX }}
    />
  );
}

export function CursorSpotlight() {
  const prefersReducedMotion = useReducedMotion();
  const spotlightRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    if (coarse) return;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      setVisible((prev) => (prev ? prev : true));
      if (spotlightRef.current) {
        spotlightRef.current.style.transform = `translate3d(${e.clientX - 320}px, ${e.clientY - 320}px, 0)`;
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className={`no-print pointer-events-none fixed inset-0 z-10 overflow-hidden transition-opacity duration-300 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div
        ref={spotlightRef}
        className="w-[640px] h-[640px] rounded-full will-change-transform dark:opacity-100 opacity-55"
        style={{
          background:
            'radial-gradient(circle, rgba(0, 229, 255, 0.08) 0%, rgba(139, 92, 246, 0.035) 38%, transparent 70%)',
        }}
      />
    </div>
  );
}

export function TiltCard({
  children,
  className = '',
  disableTilt = false,
}: {
  children: ReactNode;
  className?: string;
  disableTilt?: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType === 'touch') return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;

    if (!disableTilt) {
      const px = relX / rect.width - 0.5;
      const py = relY / rect.height - 0.5;
      el.style.transform = `perspective(950px) rotateX(${(-py * 4.2).toFixed(2)}deg) rotateY(${(px * 4.2).toFixed(2)}deg)`;
    }

    el.style.setProperty('--card-mx', `${relX.toFixed(0)}px`);
    el.style.setProperty('--card-my', `${relY.toFixed(0)}px`);

    const inner = el.querySelector<HTMLElement>('.gradient-border-card');
    if (inner) {
      inner.style.setProperty('--card-mx', `${relX.toFixed(0)}px`);
      inner.style.setProperty('--card-my', `${relY.toFixed(0)}px`);
    }
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el || disableTilt) return;
    el.style.transform = '';
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={
        disableTilt
          ? undefined
          : {
              transition: 'transform 190ms cubic-bezier(0.16, 1, 0.3, 1)',
            }
      }
      className={`${disableTilt ? '' : 'will-change-transform '}${className}`}
    >
      {children}
    </div>
  );
}

export function MagneticButton({
  children,
  className = '',
  onClick,
  type = 'button',
  ariaLabel,
}: {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  ariaLabel?: string;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (prefersReducedMotion || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
    setOffset({ x: dx, y: dy });
  };

  const handleLeave = () => setOffset({ x: 0, y: 0 });

  return (
    <button
      type={type}
      aria-label={ariaLabel}
      onClick={onClick}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{
        transform:
          prefersReducedMotion || (offset.x === 0 && offset.y === 0)
            ? undefined
            : `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition: 'transform 160ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={className}
    >
      {children}
    </button>
  );
}

export function RevealBlock({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.42, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function MaskRevealText({
  children,
  className = '',
  delay = 0,
  immediate = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '100%', opacity: 0 }}
        animate={immediate ? { y: '0%', opacity: 1 } : undefined}
        whileInView={immediate ? undefined : { y: '0%', opacity: 1 }}
        viewport={immediate ? undefined : { once: true, amount: 0.25 }}
        transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function StaggeredTypography({
  children,
  className = '',
  immediate = false,
}: {
  children: ReactNode;
  className?: string;
  immediate?: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      animate={immediate ? 'visible' : undefined}
      whileInView={immediate ? undefined : 'visible'}
      viewport={immediate ? undefined : { once: true, amount: 0.2 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.08,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggeredLine({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 14 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ScrollZoomFrame({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const tween = gsap.fromTo(
        el,
        { scale: 0.972, opacity: 0.92 },
        {
          scale: 1,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            end: 'center 52%',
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
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}

export function ParallaxLayer({
  children,
  className = '',
  offset = 18,
}: {
  children: ReactNode;
  className?: string;
  offset?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const tween = gsap.fromTo(
        el,
        { y: offset },
        {
          y: -offset,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.45,
          },
        }
      );

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, [offset]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}

export function CircuitSectionDivider({ label }: { label?: string }) {
  const prefersReducedMotion = useReducedMotion();
  const gradId = useId();

  return (
    <div aria-hidden="true" className="relative w-full py-2 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 relative flex items-center justify-center">
        <svg
          viewBox="0 0 1152 28"
          fill="none"
          className="w-full h-7 overflow-visible"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00E5FF" stopOpacity="0" />
              <stop offset="30%" stopColor="#00E5FF" stopOpacity="0.65" />
              <stop offset="50%" stopColor="#EAF2FF" stopOpacity="0.85" />
              <stop offset="70%" stopColor="#8B5CF6" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Base hairline */}
          <line
            x1="0"
            y1="14"
            x2="1152"
            y2="14"
            className="stroke-slate-200/80 dark:stroke-white/8"
            strokeWidth="1"
          />

          {/* Gemini-style curved energy filaments */}
          <motion.path
            d="M 140 14 Q 360 2 576 14 T 1012 14"
            stroke={`url(#${gradId})`}
            strokeWidth="1.25"
            initial={prefersReducedMotion ? { pathLength: 1, opacity: 0.7 } : { pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 0.85 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.path
            d="M 140 14 Q 360 26 576 14 T 1012 14"
            stroke={`url(#${gradId})`}
            strokeWidth="1"
            initial={prefersReducedMotion ? { pathLength: 1, opacity: 0.5 } : { pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 0.55 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1.05, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Center circuit node */}
          <circle cx="576" cy="14" r="3" className="fill-[#0284C7] dark:fill-[#00E5FF]" />
        </svg>

        {label && (
          <span className="hidden sm:inline-block absolute right-8 px-2 text-[10px] font-mono tracking-wider text-slate-400 dark:text-slate-500 bg-[#F5F7FB] dark:bg-[#080B12]">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}

export function ScrollParallaxHeadline({
  children,
  className = '',
  shiftX = 18,
}: {
  children: ReactNode;
  className?: string;
  shiftX?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const tween = gsap.fromTo(
        el,
        { x: -shiftX, scale: 0.985 },
        {
          x: shiftX * 0.4,
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            end: 'center 42%',
            scrub: 0.45,
          },
        }
      );

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, [shiftX]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}

export function GlowingSectionIndex({
  number,
  label,
  tone = 'cyan',
  className = '',
}: {
  number: string;
  label: string;
  tone?: 'cyan' | 'violet';
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();
  const accentColor =
    tone === 'violet'
      ? 'text-violet-700 dark:text-[#8B5CF6]'
      : 'text-cyan-700 dark:text-[#00E5FF]';
  const glowBg =
    tone === 'violet'
      ? 'bg-violet-600 dark:bg-[#8B5CF6] shadow-[0_0_12px_rgba(139,92,246,0.7)]'
      : 'bg-cyan-600 dark:bg-[#00E5FF] shadow-[0_0_12px_rgba(0,229,255,0.7)]';

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className={`inline-flex items-center gap-2.5 text-[20px] font-mono tracking-wider mb-3 ${className}`}
    >
      <span className={`font-semibold tabular-nums ${accentColor}`}>{number}</span>
      <span
        aria-hidden="true"
        className={`h-[1.5px] w-5 rounded-full transition-transform duration-500 ${glowBg}`}
      />
      <span className="text-slate-600 dark:text-slate-300">{label}</span>
    </motion.div>
  );
}

