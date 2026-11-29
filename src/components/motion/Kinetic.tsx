'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

// Motion.dev based helpers — Originkit / Motion.dev style, scratch-built.

export function Magnetic({ children, strength = 0.35 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const x = useMotionValue(0); const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 14 }); const sy = useSpring(y, { stiffness: 180, damping: 14 });
  return (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy, display: 'inline-block' }}
      onMouseMove={(e) => {
        const r = ref.current?.getBoundingClientRect(); if (!r) return;
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onMouseLeave={() => { x.set(0); y.set(0); }}
    >
      {children}
    </motion.div>
  );
}

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&@!?01';

export function ScrambleWord({ words, className }: { words: string[]; className?: string }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(words[0]);
  useEffect(() => {
    const target = words[index];
    let frame = 0; const total = 16;
    const id = window.setInterval(() => {
      frame += 1;
      const revealed = Math.floor((frame / total) * target.length);
      let out = target.slice(0, revealed);
      for (let i = revealed; i < target.length; i += 1) out += CHARS[Math.floor(Math.random() * CHARS.length)];
      setText(out);
      if (frame >= total) { setText(target); window.clearInterval(id); }
    }, 30);
    const next = window.setTimeout(() => setIndex((i) => (i + 1) % words.length), 2600);
    return () => { window.clearInterval(id); window.clearTimeout(next); };
  }, [index, words]);
  return <span className={className}>{text}</span>;
}

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 32, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
