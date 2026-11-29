'use client';

// TOTAL REDESIGN FROM SCRATCH — v5
// Structure first, content second. Most copy below is PLACEHOLDER on
// purpose (Rafsan Sir, 30 Nov 2026): edit the text later, the structure
// and motion are the point now.
// Inspiration: kodeimmersive / utopatokyo one-scroll immersion,
// Originkit kinetic type, Motion.dev, Spline/Rive toys, Gather Lite
// particles, threeui 3D landing pages, thibaut.cool 3D room.

import React, { useCallback, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { ParticleField } from '@/components/motion/ParticleField';
import { Magnetic, Reveal, ScrambleWord } from '@/components/motion/Kinetic';
import { MonsoonAtmosphere } from '@/components/motion/MonsoonAtmosphere';

const ROLES = ['BUILDER.', 'ENGINEER.', 'MAKER.', 'DREAMER.'];

// PLACEHOLDER content — structure only, edit later
const PROJECTS = [
  { slug: 'ujaan', index: '01', title: 'Ujaan', tag: 'AI · Flood dispatch', year: '2026', plate: '/media/plate-ujaan.jpg', blurb: 'Placeholder — flood-risk harvester dispatch for the Haor Basin.' },
  { slug: 'ottobudget', index: '02', title: 'OttoBudget', tag: 'Android · Finance', year: 'Ongoing', plate: '/media/plate-ottobudget.jpg', blurb: 'Placeholder — offline-first finance ledger, zero SMS permissions.' },
  { slug: 'vellum', index: '03', title: 'Vellum', tag: 'Pipeline · Cinema', year: '2026', plate: '/media/plate-vellum.jpg', blurb: 'Placeholder — programmatic lyric cinema, Remotion pipeline.' },
  { slug: 'mess-manager', index: '04', title: 'Mess Manager', tag: 'Android · Ledger', year: 'Ongoing', plate: '/media/plate-mess-manager.jpg', blurb: 'Placeholder — zero-drift shared accounting in integer paisa.' },
  { slug: 'living-sylhet-studio', index: '05', title: 'Sylhet Studio', tag: 'Three.js · 3D', year: '2026', plate: '/media/hero-sylhet-studio.jpg', blurb: 'Placeholder — rainy Sylhet desk, procedural Three.js workspace.' },
];

const MARQUEE = ['RAFSAN JANI', 'OFFLINE-FIRST', 'APPLIED AI', 'THREE.JS', 'KOTLIN', 'SYLHET', 'MONSOON', 'MAKE IT MOVE'];

export function ScratchExperience() {
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 90, damping: 20 });

  const [activeProject, setActiveProject] = useState<number | null>(0);
  const [previewPos, setPreviewPos] = useState({ x: 0, y: 0 });
  const [burstCount, setBurstCount] = useState(0);
  const [blobShape, setBlobShape] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const onWorkMouse = useCallback((e: React.MouseEvent) => {
    setPreviewPos({ x: e.clientX + 24, y: e.clientY - 140 });
  }, []);

  const blobStyles = [
    'border-radius: 58% 42% 55% 45% / 55% 48% 52% 45%; background: linear-gradient(135deg,#E6C48F,#C97E5C);',
    'border-radius: 42% 58% 38% 62% / 48% 62% 38% 52%; background: linear-gradient(135deg,#6AD1A6,#6FA3A0);',
    'border-radius: 50% 50% 62% 38% / 38% 58% 42% 62%; background: linear-gradient(135deg,#A78BFA,#6FA3A0);',
  ];

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#050608] text-[#F2F0E9] selection:bg-[#E6C48F]/30">
      {/* Top nav — minimal, floating */}
      <header className="fixed inset-x-0 top-0 z-50">
        <nav className="mx-auto mt-4 flex max-w-[1440px] items-center justify-between px-[5vw]">
          <Link href="/" className="glass rounded-full px-4 py-2 font-display text-sm tracking-[0.12em]">RAFSAN JANI ✦</Link>
          <div className="glass hidden items-center gap-6 rounded-full px-6 py-2.5 text-[13px] text-[#F2F0E9]/80 sm:flex">
            <a href="#work" className="transition hover:text-white">Work</a>
            <a href="#playground" className="transition hover:text-white">Playground</a>
            <a href="#about" className="transition hover:text-white">About</a>
            <a href="#contact" className="rounded-full bg-[#E6C48F] px-4 py-1.5 font-medium text-[#050608] transition hover:bg-[#F0D3A5]">Say hello →</a>
          </div>
        </nav>
        <div className="mx-auto mt-3 h-[2px] max-w-[1440px] bg-white/5 px-[5vw]"><motion.div className="h-full origin-left bg-[#E6C48F]" style={{ scaleX: smoothProgress }} /></div>
      </header>

      {/* HERO */}
      <section ref={heroRef} aria-label="Introduction" className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden px-[5vw] pb-16 pt-28">
        <div className="absolute inset-0" aria-hidden="true">
          <ParticleField />
          <MonsoonAtmosphere intensity={0.7} />
          <div className="glow-blob blob-drift left-[10%] top-[12%] h-96 w-96 bg-[#E6C48F]/20" />
          <div className="glow-blob blob-drift right-[4%] top-[38%] h-80 w-80 bg-[#6FA3A0]/20" />
          <div className="glow-blob blob-drift bottom-[8%] left-[38%] h-72 w-72 bg-[#A78BFA]/15" />
        </div>

        <motion.div style={{ y: heroY, scale: heroScale, opacity: heroOpacity }} className="relative">
          <p className="font-mono text-[11px] tracking-[0.28em] text-[#E6C48F]">SYLHET, BANGLADESH — CSE, SUST · CLICK ANYWHERE, PARTICLES BURST</p>
          <h1 className="mt-5 font-display leading-[0.86] tracking-[0.01em] text-[clamp(4rem,14vw,12rem)]">
            RAFSAN<br />JANI<span className="text-[#E6C48F]">.</span>
          </h1>
          <div className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-2">
            <span className="font-serif italic text-[clamp(1.6rem,3.5vw,2.8rem)] text-white/85">I build software that feels</span>
            <ScrambleWord words={ROLES} className="font-display text-[clamp(1.6rem,3.5vw,2.8rem)] text-[#E6C48F]" />
          </div>
          <p className="mt-6 max-w-[54ch] text-[15px] leading-[1.7] text-white/70 sm:text-base">
            Placeholder intro — offline-first Android, applied AI, and procedural visual software.
            This site is a living playground, not a CV in a suit. Move your mouse. Click. Scroll. It should move back.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-5">
            <Magnetic><a href="#work" className="inline-flex items-center gap-2 rounded-full bg-[#E6C48F] px-8 py-4 text-[15px] font-semibold text-[#050608] transition hover:bg-[#F0D3A5]">See the work ↓</a></Magnetic>
            <Magnetic><Link href="/studio" className="glass inline-flex items-center gap-2 rounded-full px-8 py-4 text-[15px] transition hover:border-[#E6C48F]/60 hover:text-[#E6C48F]">Enter 3D Studio ↗</Link></Magnetic>
          </div>
        </motion.div>
      </section>

      {/* Marquee */}
      <div className="relative z-10 overflow-hidden border-y border-white/10 bg-[#050608]/80 py-4 backdrop-blur" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((d) => (
            <div key={d} className="flex shrink-0 items-center">
              {MARQUEE.map((m) => (<span key={`${d}-${m}`} className="flex items-center font-display text-sm tracking-[0.1em] text-white/70"><span className="px-5">{m}</span><span className="text-[#E6C48F]">✦</span></span>))}
            </div>
          ))}
        </div>
      </div>

      {/* WORK LAB — hover list, cursor-following preview */}
      <main id="work" className="relative z-10 mx-auto max-w-[1440px] px-[5vw] py-24 md:py-32" onMouseMove={onWorkMouse}>
        <Reveal><p className="font-mono text-[11px] tracking-[0.28em] text-[#E6C48F]">01 — SELECTED WORK · HOVER A ROW</p></Reveal>
        <Reveal delay={0.08}><h2 className="mt-4 font-display text-[clamp(2.8rem,7vw,6rem)] leading-[0.9]">WORK THAT<br />MOVES<span className="text-[#E6C48F]">.</span></h2></Reveal>

        <div className="mt-14 border-t border-white/10">
          {PROJECTS.map((p, i) => (
            <motion.a
              key={p.slug}
              href={`/work/${p.slug}`}
              onMouseEnter={() => setActiveProject(i)}
              onFocus={() => setActiveProject(i)}
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.05 }}
              className={`group grid grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-white/10 py-7 transition sm:gap-8 ${activeProject === i ? 'bg-white/[0.04]' : ''}`}
            >
              <span className="font-mono text-xs text-white/40">{p.index}</span>
              <span>
                <span className="block font-display text-[clamp(1.9rem,4.5vw,3.4rem)] leading-none transition-transform duration-300 group-hover:translate-x-3 group-hover:text-[#E6C48F]">{p.title.toUpperCase()}</span>
                <span className="mt-2 block text-sm text-white/60">{p.blurb}</span>
              </span>
              <span className="text-right"><span className="block font-mono text-[11px] tracking-[0.14em] text-white/50">{p.tag.toUpperCase()}</span><span className="mt-1 block font-mono text-[11px] text-white/40">{p.year}</span></span>
            </motion.a>
          ))}
        </div>

        {/* Cursor preview — desktop only */}
        {activeProject !== null && (
          <div className="pointer-events-none fixed z-40 hidden w-[320px] overflow-hidden rounded-2xl border border-white/15 shadow-2xl lg:block" style={{ left: previewPos.x, top: previewPos.y, transform: 'rotate(2deg)' }} aria-hidden="true">
            <Image src={PROJECTS[activeProject].plate} alt="" width={640} height={400} className="aspect-[16/10] w-full object-cover" />
          </div>
        )}
      </main>

      {/* PLAYGROUND — wow toys */}
      <section id="playground" className="relative z-10 mx-auto max-w-[1440px] px-[5vw] pb-24 md:pb-32">
        <Reveal><p className="font-mono text-[11px] tracking-[0.28em] text-[#E6C48F]">02 — PLAYGROUND · TRY THEM</p></Reveal>
        <Reveal delay={0.08}><h2 className="mt-4 font-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.9]">TOUCH IT.<br />IT TOUCHES BACK.</h2></Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <Reveal className="glass rounded-3xl p-7">
            <h3 className="font-display text-xl">BURST BUTTON</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/65">Placeholder toy — every click is a tiny celebration. Count: {burstCount}</p>
            <button type="button" onClick={() => setBurstCount((c) => c + 1)} className="mt-6 rounded-full bg-[#E6C48F] px-6 py-3 font-semibold text-[#050608] transition active:scale-95">💥 Burst ×{burstCount}</button>
          </Reveal>

          <Reveal delay={0.08} className="glass rounded-3xl p-7">
            <h3 className="font-display text-xl">TILT CARD</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/65">Placeholder toy — move your mouse over this card.</p>
            <div
              className="tilt-card mt-6 rounded-2xl border border-white/15 bg-gradient-to-br from-[#E6C48F]/25 to-[#6FA3A0]/25 p-6 text-center"
              style={{ transform: `perspective(700px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
              onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); setTilt({ x: ((e.clientY - r.top) / r.height - 0.5) * -18, y: ((e.clientX - r.left) / r.width - 0.5) * 18 }); }}
              onMouseLeave={() => setTilt({ x: 0, y: 0 })}
            >
              <div className="font-display text-3xl">HIRE ME</div>
              <div className="mt-1 font-mono text-[11px] tracking-[0.2em] text-white/60">PRESS THE KEYS — THIBAUT.COOL STYLE</div>
            </div>
          </Reveal>

          <Reveal delay={0.16} className="glass rounded-3xl p-7">
            <h3 className="font-display text-xl">MORPH BLOB</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/65">Placeholder toy — shader-gradient blob, click to morph it.</p>
            <button type="button" onClick={() => setBlobShape((s) => (s + 1) % 3)} className="mt-6 block h-28 w-28 transition-all duration-700 hover:scale-105" style={{ borderRadius: blobStyles[blobShape].split(';')[0].replace('border-radius: ', ''), background: blobStyles[blobShape].split('background: ')[1].replace(';', '') }} aria-label="Morph the blob" />
          </Reveal>
        </div>
      </section>

      {/* ABOUT — placeholder structure */}
      <section id="about" className="relative z-10 mx-auto max-w-[1440px] px-[5vw] pb-24 md:pb-32">
        <Reveal><p className="font-mono text-[11px] tracking-[0.28em] text-[#E6C48F]">03 — ABOUT · PLACEHOLDER TEXT</p></Reveal>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {[
            ['SUST · CSE', 'Placeholder — B.Sc. CSE at Shahjalal University of Science and Technology, Sylhet.'],
            ['WAFFLE UP · TWORON', 'Placeholder — AI & automation, and teaching STEM / programming.'],
            ['DINAJPUR → SYLHET', 'Placeholder — grew up in Dinajpur, now building in Sylhet. Cadet College, 17th National Merit.'],
          ].map(([t, b]) => (
            <Reveal key={t} className="glass rounded-3xl p-7 transition hover:-translate-y-1.5"><h3 className="font-display text-lg text-[#E6C48F]">{t}</h3><p className="mt-3 text-sm leading-relaxed text-white/70">{b}</p></Reveal>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <footer id="contact" className="relative z-10 border-t border-white/10 px-[5vw] py-24 text-center md:py-32">
        <Reveal><p className="font-mono text-[11px] tracking-[0.28em] text-[#E6C48F]">04 — SAY HELLO</p></Reveal>
        <Reveal delay={0.08}>
          <h2 className="mx-auto mt-6 max-w-4xl font-display text-[clamp(2.8rem,8vw,7rem)] leading-[0.9]">LET&apos;S BUILD<br />SOMETHING <span className="text-[#E6C48F]">WILD.</span></h2>
        </Reveal>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
          <Magnetic><a href="mailto:rafsan2972jani@gmail.com" className="inline-flex items-center gap-2 rounded-full bg-[#E6C48F] px-9 py-4 text-base font-semibold text-[#050608] transition hover:bg-[#F0D3A5]">rafsan2972jani@gmail.com ↗</a></Magnetic>
          <a href="https://github.com/rafsan-j" target="_blank" rel="noreferrer" className="text-white/70 transition hover:text-white">GitHub</a>
          <a href="https://linkedin.com/in/rafsan-jani72" target="_blank" rel="noreferrer" className="text-white/70 transition hover:text-white">LinkedIn</a>
        </div>
        <p className="mt-14 font-mono text-[11px] tracking-[0.14em] text-white/40">© 2026 RAFSAN JANI · SYLHET, BANGLADESH · REDESIGNED FROM SCRATCH — CONTENT IS PLACEHOLDER, EDIT LATER</p>
      </footer>
    </div>
  );
}

export default ScratchExperience;
