import { useEffect, useRef, useState } from 'react';

interface SiliconNeuralCanvasProps {
  theme: 'dark' | 'light';
}

interface CoreNode {
  baseAngle: number;
  ringRatio: number;
  size: number;
  hue: 'cyan' | 'violet' | 'slate';
  phase: number;
}

interface PulsePacket {
  fromIdx: number;
  toIdx: number;
  speed: number;
  offset: number;
  hue: 'cyan' | 'violet';
}

const CORE_NODES: CoreNode[] = [
  // Inner AI neural ring (8 nodes)
  ...Array.from({ length: 8 }, (_, i) => ({
    baseAngle: (i / 8) * Math.PI * 2,
    ringRatio: 0.23,
    size: i % 2 === 0 ? 3.2 : 2.4,
    hue: (i % 2 === 0 ? 'cyan' : 'violet') as 'cyan' | 'violet',
    phase: i * 0.8,
  })),
  // Mid quantum-compute interference ring (10 nodes)
  ...Array.from({ length: 10 }, (_, i) => ({
    baseAngle: (i / 10) * Math.PI * 2 + 0.2,
    ringRatio: 0.35,
    size: i % 3 === 0 ? 3.0 : 2.1,
    hue: (i % 2 === 0 ? 'violet' : 'cyan') as 'cyan' | 'violet',
    phase: i * 0.65,
  })),
];

const PULSE_PACKETS: PulsePacket[] = [
  { fromIdx: 0, toIdx: 11, speed: 0.42, offset: 0.0, hue: 'cyan' },
  { fromIdx: 2, toIdx: 13, speed: 0.38, offset: 0.28, hue: 'violet' },
  { fromIdx: 4, toIdx: 15, speed: 0.46, offset: 0.55, hue: 'cyan' },
  { fromIdx: 6, toIdx: 17, speed: 0.4, offset: 0.78, hue: 'violet' },
  { fromIdx: 1, toIdx: 5, speed: 0.32, offset: 0.14, hue: 'cyan' },
  { fromIdx: 3, toIdx: 7, speed: 0.35, offset: 0.64, hue: 'violet' },
];

export function SiliconNeuralCanvas({ theme }: SiliconNeuralCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef(theme);
  const pointerRef = useRef({ tx: 0, ty: 0, cx: 0, cy: 0, active: false });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    const startTime = performance.now();

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(260, rect.width);
      height = Math.max(280, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const drawRoundedRectPath = (
      x: number,
      y: number,
      w: number,
      h: number,
      r: number
    ) => {
      const radius = Math.min(r, w / 2, h / 2);
      ctx.beginPath();
      ctx.moveTo(x + radius, y);
      ctx.lineTo(x + w - radius, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
      ctx.lineTo(x + w, y + h - radius);
      ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
      ctx.lineTo(x + radius, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
      ctx.lineTo(x, y + radius);
      ctx.quadraticCurveTo(x, y, x + radius, y);
      ctx.closePath();
    };

    const renderFrame = (now: number) => {
      const isDark = themeRef.current === 'dark';
      const elapsed = prefersReducedMotion ? 0 : (now - startTime) * 0.001;

      // Smooth pointer damping for parallax
      const ptr = pointerRef.current;
      ptr.cx += (ptr.tx - ptr.cx) * 0.08;
      ptr.cy += (ptr.ty - ptr.cy) * 0.08;

      const cyan = isDark ? '#00E5FF' : '#0284C7';
      const violet = isDark ? '#8B5CF6' : '#6D28D9';
      const ink = isDark ? '#EAF2FF' : '#0F172A';
      const mutedStroke = isDark ? 'rgba(148, 163, 184, 0.22)' : 'rgba(15, 23, 42, 0.14)';

      ctx.clearRect(0, 0, width, height);

      const minDim = Math.min(width, height);
      const floatY = prefersReducedMotion ? 0 : Math.sin(elapsed * 1.15) * 5;
      const breath = prefersReducedMotion ? 0.85 : 0.72 + 0.28 * Math.sin(elapsed * 1.8);

      const cx = width * 0.5 + ptr.cx * 10;
      const cy = height * 0.5 + floatY + ptr.cy * 10;

      // 1. Subtle breathing ambient aura behind the unified symbol
      const auraGrad = ctx.createRadialGradient(cx, cy, minDim * 0.04, cx, cy, minDim * 0.46);
      auraGrad.addColorStop(0, isDark ? `rgba(0, 229, 255, ${0.18 * breath})` : `rgba(2, 132, 199, ${0.14 * breath})`);
      auraGrad.addColorStop(0.5, isDark ? `rgba(139, 92, 246, ${0.1 * breath})` : `rgba(109, 40, 217, ${0.07 * breath})`);
      auraGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = auraGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, minDim * 0.46, 0, Math.PI * 2);
      ctx.fill();

      // 2. Outer rotating holographic engineering ring (unified perimeter)
      const outerR = minDim * 0.41;
      const midR = minDim * 0.34;
      const rotOuter = elapsed * 0.14;
      const rotInner = -elapsed * 0.21;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rotOuter);

      ctx.strokeStyle = isDark ? 'rgba(0, 229, 255, 0.28)' : 'rgba(2, 132, 199, 0.28)';
      ctx.lineWidth = 1.25;
      ctx.setLineDash([8, 7]);
      ctx.beginPath();
      ctx.arc(0, 0, outerR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Degree tick notches around outer ring
      for (let i = 0; i < 36; i++) {
        const a = (i / 36) * Math.PI * 2;
        const major = i % 9 === 0;
        const r1 = outerR - (major ? 7 : 3.5);
        const r2 = outerR + (major ? 5 : 2);
        ctx.strokeStyle = major
          ? cyan
          : isDark
            ? 'rgba(234, 242, 255, 0.22)'
            : 'rgba(15, 23, 42, 0.18)';
        ctx.lineWidth = major ? 1.8 : 1;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * r1, Math.sin(a) * r1);
        ctx.lineTo(Math.cos(a) * r2, Math.sin(a) * r2);
        ctx.stroke();
      }
      ctx.restore();

      // 3. Counter-rotating quantum phase ellipses (intersecting tilted orbits)
      ctx.save();
      ctx.translate(cx, cy);
      for (let e = 0; e < 2; e++) {
        ctx.save();
        ctx.rotate((e === 0 ? 0.58 : -0.58) + elapsed * (e === 0 ? 0.12 : -0.1));
        ctx.strokeStyle =
          e === 0
            ? isDark
              ? `rgba(139, 92, 246, ${0.32 + 0.18 * breath})`
              : `rgba(109, 40, 217, ${0.26 + 0.14 * breath})`
            : isDark
              ? `rgba(0, 229, 255, ${0.28 + 0.16 * breath})`
              : `rgba(2, 132, 199, ${0.24 + 0.14 * breath})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.ellipse(0, 0, outerR * 0.94, outerR * 0.34, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Orbiting quantum carrier bead
        const qAngle = elapsed * (e === 0 ? 0.85 : -0.75) + e * Math.PI;
        const qx = Math.cos(qAngle) * outerR * 0.94;
        const qy = Math.sin(qAngle) * outerR * 0.34;
        ctx.fillStyle = e === 0 ? violet : cyan;
        ctx.beginPath();
        ctx.arc(qx, qy, 3.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();

      // 4. Mid rotating segmented silicon ring
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rotInner);
      ctx.strokeStyle = isDark ? 'rgba(139, 92, 246, 0.36)' : 'rgba(109, 40, 217, 0.28)';
      ctx.lineWidth = 1.5;
      for (let arcIdx = 0; arcIdx < 4; arcIdx++) {
        const startA = arcIdx * (Math.PI / 2) + 0.18;
        const endA = (arcIdx + 1) * (Math.PI / 2) - 0.18;
        ctx.beginPath();
        ctx.arc(0, 0, midR, startA, endA);
        ctx.stroke();
      }
      ctx.restore();

      // 5. Embedded Silicon Die Square + Radiating PCB Pins & Circuit Traces
      const dieSize = minDim * 0.34;
      const dieCx = cx + ptr.cx * 5;
      const dieCy = cy + ptr.cy * 5;
      const halfDie = dieSize * 0.5;

      // Radiating PCB traces + terminal pads from all 4 sides of the silicon package
      const pinsPerSide = 5;
      for (let side = 0; side < 4; side++) {
        for (let p = 0; p < pinsPerSide; p++) {
          const offsetRatio = ((p - (pinsPerSide - 1) / 2) / pinsPerSide) * 0.72;
          const pinSpan = dieSize * 0.14;
          let x1 = 0;
          let y1 = 0;
          let x2 = 0;
          let y2 = 0;

          if (side === 0) {
            x1 = dieCx + offsetRatio * dieSize;
            y1 = dieCy - halfDie;
            x2 = x1;
            y2 = y1 - pinSpan;
          } else if (side === 1) {
            x1 = dieCx + halfDie;
            y1 = dieCy + offsetRatio * dieSize;
            x2 = x1 + pinSpan;
            y2 = y1;
          } else if (side === 2) {
            x1 = dieCx + offsetRatio * dieSize;
            y1 = dieCy + halfDie;
            x2 = x1;
            y2 = y1 + pinSpan;
          } else {
            x1 = dieCx - halfDie;
            y1 = dieCy + offsetRatio * dieSize;
            x2 = x1 - pinSpan;
            y2 = y1;
          }

          const activePin = (p + side) % 2 === 0;
          ctx.strokeStyle = activePin
            ? isDark
              ? `rgba(0, 229, 255, ${0.42 + 0.3 * breath})`
              : `rgba(2, 132, 199, ${0.42 + 0.25 * breath})`
            : mutedStroke;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();

          ctx.fillStyle = activePin ? cyan : violet;
          ctx.beginPath();
          ctx.arc(x2, y2, 2.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Silicon substrate backing + breathing glowing edge
      ctx.save();
      drawRoundedRectPath(dieCx - halfDie, dieCy - halfDie, dieSize, dieSize, 16);
      ctx.fillStyle = isDark ? 'rgba(11, 17, 30, 0.92)' : 'rgba(255, 255, 255, 0.94)';
      ctx.fill();

      const edgeGrad = ctx.createLinearGradient(
        dieCx - halfDie,
        dieCy - halfDie,
        dieCx + halfDie,
        dieCy + halfDie
      );
      edgeGrad.addColorStop(0, cyan);
      edgeGrad.addColorStop(0.5, violet);
      edgeGrad.addColorStop(1, cyan);
      ctx.strokeStyle = edgeGrad;
      ctx.globalAlpha = 0.65 + 0.35 * breath;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.restore();

      // Inner etched silicon frame + software bracket corners
      const innerSize = dieSize * 0.72;
      const halfInner = innerSize * 0.5;
      drawRoundedRectPath(dieCx - halfInner, dieCy - halfInner, innerSize, innerSize, 10);
      ctx.strokeStyle = isDark ? 'rgba(234, 242, 255, 0.14)' : 'rgba(15, 23, 42, 0.12)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // 6. Neural & Quantum Synaptic Graph Rotating Gently Inside / Around the Die
      const computedNodes = CORE_NODES.map((n, idx) => {
        const speed = idx < 8 ? 0.22 : -0.16;
        const a = n.baseAngle + elapsed * speed;
        const r = minDim * n.ringRatio;
        return {
          x: dieCx + Math.cos(a) * r,
          y: dieCy + Math.sin(a) * r,
          size: n.size,
          hue: n.hue,
          phase: n.phase,
        };
      });

      // Synaptic links connecting inner AI ring & outer quantum-software ring
      for (let i = 0; i < 8; i++) {
        const aNode = computedNodes[i];
        const nextInner = computedNodes[(i + 1) % 8];
        const outerMatch = computedNodes[8 + ((i * 1) % 10)];
        const crossMatch = computedNodes[8 + ((i + 3) % 10)];

        [nextInner, outerMatch, crossMatch].forEach((target, linkKind) => {
          ctx.strokeStyle =
            linkKind === 0
              ? isDark
                ? 'rgba(0, 229, 255, 0.28)'
                : 'rgba(2, 132, 199, 0.24)'
              : isDark
                ? 'rgba(139, 92, 246, 0.22)'
                : 'rgba(109, 40, 217, 0.18)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(aNode.x, aNode.y);
          ctx.lineTo(target.x, target.y);
          ctx.stroke();
        });

        // Radial link to central unified crystal
        ctx.strokeStyle = isDark ? 'rgba(0, 229, 255, 0.24)' : 'rgba(2, 132, 199, 0.2)';
        ctx.beginPath();
        ctx.moveTo(dieCx, dieCy);
        ctx.lineTo(aNode.x, aNode.y);
        ctx.stroke();
      }

      // Traveling signal pulses along synaptic edges
      if (!prefersReducedMotion) {
        PULSE_PACKETS.forEach((pkt) => {
          const nA = computedNodes[pkt.fromIdx];
          const nB = computedNodes[pkt.toIdx];
          if (!nA || !nB) return;
          const t = (elapsed * pkt.speed + pkt.offset) % 1;
          const px = nA.x + (nB.x - nA.x) * t;
          const py = nA.y + (nB.y - nA.y) * t;
          ctx.fillStyle = pkt.hue === 'cyan' ? cyan : violet;
          ctx.beginPath();
          ctx.arc(px, py, 2.3, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      // Render synaptic nodes
      computedNodes.forEach((node) => {
        const pulse = prefersReducedMotion ? 1 : 0.75 + 0.25 * Math.sin(elapsed * 2.4 + node.phase);
        ctx.fillStyle = node.hue === 'cyan' ? cyan : violet;
        ctx.globalAlpha = pulse;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.size, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      // 7. Central Unified Core Emblem (diamond silicon-quantum core + crisp software brackets)
      const coreRadius = minDim * 0.056;
      ctx.save();
      ctx.translate(dieCx, dieCy);
      ctx.rotate(elapsed * 0.35);

      ctx.fillStyle = isDark ? '#080B12' : '#FFFFFF';
      ctx.strokeStyle = cyan;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, -coreRadius);
      ctx.lineTo(coreRadius, 0);
      ctx.lineTo(0, coreRadius);
      ctx.lineTo(-coreRadius, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = violet;
      ctx.beginPath();
      ctx.arc(0, 0, coreRadius * 0.34 * breath, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Subtle architectural monogram inside core frame corner
      ctx.fillStyle = isDark ? 'rgba(234, 242, 255, 0.55)' : 'rgba(15, 23, 42, 0.55)';
      ctx.font = '600 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('SILICON · AI · QUANTUM · CODE', cx, height - 18);

      // Subtle top corner reticle alignment accents
      ctx.strokeStyle = isDark ? 'rgba(0, 229, 255, 0.35)' : 'rgba(2, 132, 199, 0.32)';
      ctx.lineWidth = 1.25;
      const m = 18;
      const arm = 12;
      ctx.beginPath();
      ctx.moveTo(m, m + arm);
      ctx.lineTo(m, m);
      ctx.lineTo(m + arm, m);
      ctx.moveTo(width - m - arm, m);
      ctx.lineTo(width - m, m);
      ctx.lineTo(width - m, m + arm);
      ctx.moveTo(m, height - m - arm);
      ctx.lineTo(m, height - m);
      ctx.lineTo(m + arm, height - m);
      ctx.moveTo(width - m - arm, height - m);
      ctx.lineTo(width - m, height - m);
      ctx.lineTo(width - m, height - m - arm);
      ctx.stroke();

      // Keep ink color utilized softly on subtle axis tick
      void ink;

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame(performance.now());

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerRef.current.tx = Math.max(-1, Math.min(1, nx));
    pointerRef.current.ty = Math.max(-1, Math.min(1, ny));
    pointerRef.current.active = true;
    setTilt({
      rx: Math.max(-6, Math.min(6, -ny * 5)),
      ry: Math.max(-6, Math.min(6, nx * 5)),
    });
  };

  const handlePointerLeave = () => {
    pointerRef.current.tx = 0;
    pointerRef.current.ty = 0;
    pointerRef.current.active = false;
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative w-full h-full min-h-[340px] sm:min-h-[400px] lg:min-h-[470px] flex items-center justify-center overflow-hidden rounded-2xl"
      style={{ perspective: '950px' }}
    >
      <div
        className="w-full h-full transition-transform duration-300 ease-out will-change-transform"
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
      >
        <canvas
          ref={canvasRef}
          role="img"
          aria-label="Combined rotating engineering emblem uniting Electronics and Embedded Systems, Artificial Intelligence, Quantum Computing, and Software Engineering"
          className="block w-full h-full"
        />
      </div>
    </div>
  );
}
