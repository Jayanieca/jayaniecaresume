import { useEffect, useRef } from 'react';

interface AtmosphericCanvasProps {
  theme: 'dark' | 'light';
  activeSectionIdx: number;
}

interface DriftParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  hue: 'cyan' | 'violet';
}

interface LightningBolt {
  points: Array<{ x: number; y: number }>;
  alpha: number;
  hue: 'cyan' | 'violet';
}

const SECTION_AURORA_PALETTES = [
  // 0: Hero
  { cyan: 'rgba(0, 229, 255, 0.15)', violet: 'rgba(139, 92, 246, 0.11)', accent: 'rgba(56, 189, 248, 0.08)', lightCyan: 'rgba(2, 132, 199, 0.08)', lightViolet: 'rgba(109, 40, 217, 0.05)' },
  // 1: About
  { cyan: 'rgba(56, 189, 248, 0.14)', violet: 'rgba(99, 102, 241, 0.12)', accent: 'rgba(0, 229, 255, 0.07)', lightCyan: 'rgba(14, 165, 233, 0.075)', lightViolet: 'rgba(79, 70, 229, 0.055)' },
  // 2: Projects
  { cyan: 'rgba(0, 229, 255, 0.16)', violet: 'rgba(139, 92, 246, 0.15)', accent: 'rgba(168, 85, 247, 0.08)', lightCyan: 'rgba(2, 132, 199, 0.085)', lightViolet: 'rgba(109, 40, 217, 0.07)' },
  // 3: Skills
  { cyan: 'rgba(20, 184, 166, 0.13)', violet: 'rgba(139, 92, 246, 0.14)', accent: 'rgba(0, 229, 255, 0.08)', lightCyan: 'rgba(13, 148, 136, 0.07)', lightViolet: 'rgba(109, 40, 217, 0.07)' },
  // 4: Education
  { cyan: 'rgba(14, 165, 233, 0.14)', violet: 'rgba(124, 58, 237, 0.14)', accent: 'rgba(56, 189, 248, 0.09)', lightCyan: 'rgba(2, 132, 199, 0.075)', lightViolet: 'rgba(109, 40, 217, 0.065)' },
  // 5: Certifications
  { cyan: 'rgba(56, 189, 248, 0.13)', violet: 'rgba(168, 85, 247, 0.14)', accent: 'rgba(0, 229, 255, 0.07)', lightCyan: 'rgba(2, 132, 199, 0.07)', lightViolet: 'rgba(126, 34, 206, 0.06)' },
  // 6: Contact
  { cyan: 'rgba(0, 229, 255, 0.17)', violet: 'rgba(139, 92, 246, 0.13)', accent: 'rgba(56, 189, 248, 0.09)', lightCyan: 'rgba(2, 132, 199, 0.085)', lightViolet: 'rgba(109, 40, 217, 0.065)' },
];

export function AtmosphericCanvas({ theme, activeSectionIdx }: AtmosphericCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -9999,
    y: -9999,
    active: false,
  });

  const isDark = theme === 'dark';
  const palette =
    SECTION_AURORA_PALETTES[Math.min(SECTION_AURORA_PALETTES.length - 1, Math.max(0, activeSectionIdx))];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let lastTime = performance.now();
    let lightningTimer = 0;
    let bolt: LightningBolt | null = null;

    const particleCount = prefersReducedMotion ? 12 : isMobile ? 12 : 28;
    const particles: DriftParticle[] = Array.from({ length: particleCount }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * (isMobile ? 0.00008 : 0.00014),
      vy: -0.00005 - Math.random() * 0.00012,
      size: 1 + (i % 3) * 0.55,
      alpha: 0.16 + (i % 4) * 0.07,
      hue: i % 3 === 0 ? 'violet' : 'cyan',
    }));

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const spawnSubtleBolt = () => {
      // Subtle React Bits Lightning-inspired background circuit arc along outer margins
      const onRight = Math.random() > 0.35;
      const startX = onRight ? width * (0.74 + Math.random() * 0.2) : width * (0.08 + Math.random() * 0.16);
      const startY = height * (0.12 + Math.random() * 0.55);
      const pts: Array<{ x: number; y: number }> = [{ x: startX, y: startY }];
      let cx = startX;
      let cy = startY;
      const segments = 5;
      for (let s = 0; s < segments; s++) {
        cx += (Math.random() - 0.5) * 44;
        cy += 22 + Math.random() * 28;
        pts.push({ x: cx, y: cy });
      }
      bolt = {
        points: pts,
        alpha: 0.2,
        hue: Math.random() > 0.45 ? 'cyan' : 'violet',
      };
    };

    const draw = (now: number) => {
      const dt = Math.min(48, now - lastTime);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      const cyanRgb = isDark ? '0, 229, 255' : '2, 132, 199';
      const violetRgb = isDark ? '139, 92, 246' : '109, 40, 217';
      const ptr = pointerRef.current;

      // Update & render particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReducedMotion) {
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          if (p.y < -0.02) p.y = 1.02;
          if (p.x < -0.02) p.x = 1.02;
          if (p.x > 1.02) p.x = -0.02;
        }

        const px = p.x * width;
        const py = p.y * height;

        let boost = 0;
        if (!isMobile && ptr.active) {
          const dist = Math.hypot(px - ptr.x, py - ptr.y);
          if (dist < 170) {
            boost = (1 - dist / 170) * 0.42;
            // Subtle cursor-responsive micro-filament
            if (dist < 120) {
              ctx.beginPath();
              ctx.moveTo(px, py);
              ctx.lineTo(ptr.x, ptr.y);
              ctx.strokeStyle = `rgba(${p.hue === 'cyan' ? cyanRgb : violetRgb}, ${(1 - dist / 120) * (isDark ? 0.14 : 0.1)})`;
              ctx.lineWidth = 0.8;
              ctx.stroke();
            }
          }
        }

        const rgb = p.hue === 'cyan' ? cyanRgb : violetRgb;
        ctx.beginPath();
        ctx.arc(px, py, p.size + boost * 1.4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${(p.alpha + boost) * (isDark ? 1 : 0.72)})`;
        ctx.fill();
      }

      // Subtle atmospheric Lightning filament (desktop only, never reduced-motion, ultra-soft opacity)
      if (!prefersReducedMotion && !isMobile) {
        lightningTimer += dt;
        if (lightningTimer > 4200 && !bolt) {
          lightningTimer = 0;
          spawnSubtleBolt();
        }
        if (bolt) {
          const rgb = bolt.hue === 'cyan' ? cyanRgb : violetRgb;
          ctx.beginPath();
          bolt.points.forEach((pt, idx) => {
            if (idx === 0) ctx.moveTo(pt.x, pt.y);
            else ctx.lineTo(pt.x, pt.y);
          });
          ctx.strokeStyle = `rgba(${rgb}, ${bolt.alpha * (isDark ? 0.7 : 0.4)})`;
          ctx.lineWidth = 1.1;
          ctx.stroke();

          bolt.alpha -= dt * 0.00028;
          if (bolt.alpha <= 0) bolt = null;
        }
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    draw(performance.now());

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointerRef.current = { x: e.clientX, y: e.clientY, active: true };
    };

    const onPointerLeave = () => {
      pointerRef.current.active = false;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, [isDark]);

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Dark Veil Base Scrim */}
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          background: isDark
            ? 'radial-gradient(ellipse 85% 65% at 50% 0%, rgba(19, 27, 41, 0.45) 0%, rgba(8, 11, 18, 0.92) 72%)'
            : 'radial-gradient(ellipse 85% 65% at 50% 0%, rgba(226, 236, 250, 0.45) 0%, rgba(245, 247, 251, 0.85) 75%)',
        }}
      />

      {/* Aurora Ribbons (smoothly transitioning colors across sections) */}
      <div
        className="aurora-ribbon-a absolute -top-[18%] -left-[10%] w-[70vw] h-[55vh] rounded-full will-change-transform transition-all duration-1000"
        style={{
          background: `radial-gradient(ellipse at center, ${isDark ? palette.cyan : palette.lightCyan} 0%, transparent 70%)`,
          filter: 'blur(42px)',
        }}
      />
      <div
        className="aurora-ribbon-b hidden sm:block absolute top-[28%] -right-[12%] w-[62vw] h-[52vh] rounded-full will-change-transform transition-all duration-1000"
        style={{
          background: `radial-gradient(ellipse at center, ${isDark ? palette.violet : palette.lightViolet} 0%, transparent 72%)`,
          filter: 'blur(48px)',
        }}
      />
      <div
        className="aurora-ribbon-a hidden lg:block absolute bottom-[-16%] left-[22%] w-[56vw] h-[44vh] rounded-full will-change-transform transition-all duration-1000"
        style={{
          background: `radial-gradient(ellipse at center, ${isDark ? palette.accent : palette.lightCyan} 0%, transparent 72%)`,
          filter: 'blur(50px)',
        }}
      />

      {/* Particles & subtle Lightning Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />
    </div>
  );
}
