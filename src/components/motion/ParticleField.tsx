'use client';

import { useEffect, useRef } from 'react';

// Scratch-built interactive particle field — Gather Lite / threeui style.
// Particles drift, gather around the pointer, and burst on click.
// No library, no asset, pure canvas so it stays fast.

interface P {
  x: number; y: number; vx: number; vy: number;
  r: number; hue: number; alpha: number;
}

export function ParticleField({ density = 1 }: { density?: number }) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let w = 0; let h = 0; let raf = 0;
    let particles: P[] = [];
    const mouse = { x: -9999, y: -9999, active: false };

    const seed = () => {
      const count = Math.round(Math.min(320, Math.max(120, (w * h) / 9000)) * density);
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: 0.6 + Math.random() * 1.8,
        hue: Math.random() > 0.82 ? 38 : Math.random() > 0.5 ? 160 : 200,
        alpha: 0.25 + Math.random() * 0.55,
      }));
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(1, rect.width); h = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };

    const burst = (x: number, y: number) => {
      for (let i = 0; i < 26; i += 1) {
        const a = Math.random() * Math.PI * 2;
        const s = 1 + Math.random() * 4;
        particles.push({
          x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s,
          r: 1 + Math.random() * 2, hue: 38, alpha: 0.9,
        });
      }
      particles = particles.slice(-420);
    };

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        // gentle drift + pointer gather / repel
        if (mouse.active) {
          const dx = mouse.x - p.x; const dy = mouse.y - p.y;
          const d = Math.hypot(dx, dy) || 1;
          if (d < 140) { p.vx += (dx / d) * 0.02; p.vy += (dy / d) * 0.02; }
        }
        p.vx *= 0.985; p.vy *= 0.985;
        p.x += p.vx; p.y += p.vy;
        if (p.x < -10) p.x = w + 10; if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10; if (p.y > h + 10) p.y = -10;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 70%, 72%, ${p.alpha})`;
        ctx.fill();
      }
      // faint links near pointer
      if (mouse.active) {
        for (const p of particles) {
          const d = Math.hypot(mouse.x - p.x, mouse.y - p.y);
          if (d < 110) {
            ctx.beginPath(); ctx.moveTo(mouse.x, mouse.y); ctx.lineTo(p.x, p.y);
            ctx.strokeStyle = `rgba(230,196,143,${(0.22 * (1 - d / 110)).toFixed(3)})`;
            ctx.lineWidth = 0.6; ctx.stroke();
          }
        }
      }
      raf = window.requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left; mouse.y = e.clientY - rect.top; mouse.active = true;
    };
    const onLeave = () => { mouse.active = false; mouse.x = -9999; mouse.y = -9999; };
    const onClick = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      burst(e.clientX - rect.left, e.clientY - rect.top);
    };

    resize(); tick();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    canvas.addEventListener('pointerleave', onLeave);
    canvas.addEventListener('click', onClick);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
      canvas.removeEventListener('click', onClick);
    };
  }, [density]);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-auto absolute inset-0 h-full w-full" />;
}
