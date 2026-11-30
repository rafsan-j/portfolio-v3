'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import type { VolumetricMorphStageProps } from '@/components/three/VolumetricMorphStage';
import { MonsoonAtmosphere } from '@/components/motion/MonsoonAtmosphere';
import { ClipReveal, ParallaxFrame } from '@/components/motion/ScrollReveal';
import { FLAGSHIP_PROJECTS, SUPPORTING_PROJECTS } from '@/content/projects';
import { ESSAYS } from '@/content/writing';
import { PROFILE, TIMELINE } from '@/content/profile';
import { OttoBudgetInstrument } from '@/components/instruments/OttoBudgetInstrument';
import { VellumInstrument } from '@/components/instruments/VellumInstrument';

const VolumetricMorphStage = dynamic<VolumetricMorphStageProps>(
  () =>
    import('@/components/three/VolumetricMorphStage').then((mod) => {
      const m = mod as {
        VolumetricMorphStage?: React.ComponentType<VolumetricMorphStageProps>;
        default?: React.ComponentType<VolumetricMorphStageProps>;
      };
      return (m.VolumetricMorphStage ??
        m.default) as React.ComponentType<VolumetricMorphStageProps>;
    }),
  { ssr: false }
);

// Premium rebuild, 2026-11-30 — full content restored, nothing stripped.
// One dark theme (#050608 / gold #E6C48F) shared with the rest of the
// site and with /studio. Plates for Collate / AgriBase / ClearRiver are
// PLACEHOLDERS (see src/content/asset-map.ts) — real photos swap in
// later without a layout rebuild. Everything on this page is clickable.

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&@!?01';
const SCRAMBLE_WORDS = ['quiet.', 'disciplined.', 'dedicated.', 'alive.'];

function ScrambleWord({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(words[0]);

  useEffect(() => {
    const target = words[index];
    let frame = 0;
    const total = 18;
    const id = window.setInterval(() => {
      frame += 1;
      const revealed = Math.floor((frame / total) * target.length);
      let out = target.slice(0, revealed);
      for (let i = revealed; i < target.length; i += 1) {
        out += SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
      }
      setText(out);
      if (frame >= total) {
        setText(target);
        window.clearInterval(id);
      }
    }, 32);
    const next = window.setTimeout(() => setIndex((i) => (i + 1) % words.length), 2800);
    return () => {
      window.clearInterval(id);
      window.clearTimeout(next);
    };
  }, [index, words]);

  return <span className="font-display text-[#E6C48F]">{text}</span>;
}

const PLATES: Record<string, { src: string; alt: string; placeholder: boolean }> = {
  ottobudget: { src: '/media/plate-ottobudget.jpg', alt: 'OttoBudget native Android finance ledger and encrypted vault', placeholder: false },
  collate: { src: '/media/plate-ujaan.jpg', alt: 'Collate medical-report OCR — placeholder plate, real app screenshot to follow', placeholder: true },
  agribase: { src: '/media/plate-mess-manager.jpg', alt: 'AgriBase precision agriculture — placeholder plate, real dashboard to follow', placeholder: true },
  clearriver: { src: '/media/plate-ujaan.jpg', alt: 'Project ClearRiver biochar water filter — placeholder plate, real hardware photos to follow', placeholder: true },
  vellum: { src: '/media/plate-vellum.jpg', alt: 'Vellum procedural vocal-nasheed cinema frame from Qurrat al-Ayn', placeholder: false },
  'living-sylhet-studio': { src: '/media/hero-sylhet-studio.jpg', alt: 'Living Sylhet 3D Studio rainy desk', placeholder: false },
};

const ACCENTS: Record<string, { accent: string; glow: string }> = {
  ottobudget: { accent: '#6AD1A6', glow: 'rgba(106,209,166,0.35)' },
  collate: { accent: '#6FA3A0', glow: 'rgba(111,163,160,0.35)' },
  agribase: { accent: '#E6C48F', glow: 'rgba(230,196,143,0.35)' },
  clearriver: { accent: '#7FB3D5', glow: 'rgba(127,179,213,0.35)' },
  vellum: { accent: '#C97E5C', glow: 'rgba(201,126,92,0.35)' },
  'living-sylhet-studio': { accent: '#B8C8D4', glow: 'rgba(184,200,212,0.30)' },
};

const NAV_LINKS = [
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Writing', href: '/writing' },
  { label: 'Studio', href: '/studio' },
  { label: 'Contact', href: '/contact' },
];

const MARQUEE = [
  'OttoBudget', 'Collate', 'AgriBase', 'ClearRiver', 'Vellum', 'Sylhet 3D Studio',
  'Offline-first Android', 'Applied AI', 'Three.js', 'Kotlin', 'Remotion',
];

const ACT_GLOWS = ['#E6C48F', '#6FA3A0', '#6AD1A6', '#C97E5C', '#B8C8D4', '#7FB3D5'];

export function PremiumExperience() {
  const progressRef = useRef<number>(0);
  const [activeAct, setActiveAct] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [stillMode, setStillMode] = useState(false);
  const [tilt, setTilt] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setStillMode(reduced);
    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const p = Math.max(0, Math.min(1, window.scrollY / max));
      progressRef.current = p;
      setScrollProgress(p);
      setActiveAct(Math.min(5, Math.floor(p * 6)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToWork = useCallback(() => {
    document.getElementById('selected-work')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const onHeroMouse = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setTilt({
      x: ((e.clientY - r.top) / r.height - 0.5) * -8,
      y: ((e.clientX - r.left) / r.width - 0.5) * 10,
    });
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050608] text-[#EDE7DA] selection:bg-[#E6C48F]/25">
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
        <VolumetricMorphStage progressRef={progressRef} activeAct={activeAct} stillMode={stillMode} />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050608]/60 via-[#050608]/35 to-[#050608]/85" />
      </div>

      <div className="fixed inset-x-0 top-0 z-50 h-[3px] bg-transparent" aria-hidden="true">
        <div className="h-full bg-[#E6C48F] transition-[width] duration-150" style={{ width: `${scrollProgress * 100}%` }} />
      </div>

      <header className="fixed inset-x-0 top-0 z-40 pointer-events-none bg-gradient-to-b from-[#050608]/85 via-[#050608]/35 to-transparent">
        <nav aria-label="Primary" className="pointer-events-auto mx-auto flex max-w-[1440px] items-center justify-between px-[6vw] py-6">
          <Link href="/" className="font-serif text-[1.25rem] text-[#EDE7DA] transition-colors hover:text-[#E6C48F]">
            Rafsan Jani
          </Link>
          <div className="flex items-center gap-4 sm:gap-7">
            {NAV_LINKS.map((item) => (
              <Link key={item.href} href={item.href} className="text-[13px] text-[#EDE7DA]/75 transition-colors hover:text-[#EDE7DA]">
                {item.label}
              </Link>
            ))}
            <span className="hidden items-center gap-2 rounded-full border border-[#E6C48F]/40 px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-[#E6C48F] sm:inline-flex">
              <span className="relative flex h-2 w-2"><span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-[#6AD1A6]" /><span className="relative inline-flex h-2 w-2 rounded-full bg-[#6AD1A6]" /></span>
              OPEN TO BUILD
            </span>
          </div>
        </nav>
      </header>

      {/* HERO */}
      <section
        aria-label="Introduction"
        className="relative z-10 flex min-h-screen flex-col justify-center overflow-hidden px-[6vw] pb-20 pt-28"
        onMouseMove={onHeroMouse}
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      >
        <div className="absolute inset-0" aria-hidden="true"><MonsoonAtmosphere intensity={0.9} /></div>
        <div className="glow-blob blob-drift left-[8%] top-[18%] h-72 w-72" style={{ background: ACT_GLOWS[activeAct], opacity: 0.16 }} aria-hidden="true" />
        <div className="glow-blob blob-drift right-[6%] bottom-[12%] h-80 w-80" style={{ background: '#E6C48F', opacity: 0.12 }} aria-hidden="true" />

        <div className="relative mx-auto w-full max-w-[1440px]" style={{ transform: `perspective(1100px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}>
          <p className="kinetic-fade font-mono text-[11px] tracking-[0.22em] text-[#E6C48F] sm:text-xs" style={{ animationDelay: '0.05s' }}>
            RAFSAN JANI — CSE, SUST · SYLHET, BANGLADESH · UTC+6
          </p>

          <h1 className="mt-6 font-serif font-normal leading-[0.94] tracking-[-0.025em] text-[clamp(3.4rem,9vw,8.5rem)]">
            <span className="kinetic-line"><span style={{ animationDelay: '0.1s' }}>Engineering</span></span>
            <span className="kinetic-line"><span style={{ animationDelay: '0.22s' }}>software that</span></span>
            <span className="kinetic-line"><span style={{ animationDelay: '0.34s' }}>feels <ScrambleWord words={SCRAMBLE_WORDS} /></span></span>
          </h1>

          <p className="kinetic-fade mt-7 max-w-[52ch] text-[15px] leading-[1.7] text-[#EDE7DA]/85 sm:text-base" style={{ animationDelay: '0.5s' }}>
            {PROFILE.home.bio}
          </p>
          <p className="kinetic-fade mt-3 font-serif italic text-[1.15rem] text-[#E6C48F]" style={{ animationDelay: '0.6s' }}>
            Quiet. Disciplined. Dedicated.
          </p>

          <div className="kinetic-fade mt-10 flex flex-wrap items-center gap-5" style={{ animationDelay: '0.65s' }}>
            <button
              type="button"
              onClick={scrollToWork}
              className="tactile-press inline-flex items-center gap-2 rounded-full bg-[#E6C48F] px-7 py-3.5 text-[14px] font-medium text-[#050608] transition hover:bg-[#F0D3A5]"
            >
              Explore the work <span aria-hidden="true">↓</span>
            </button>
            <Link href="/studio" className="glass inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-[14px] text-[#EDE7DA] transition hover:border-[#E6C48F]/60 hover:text-[#E6C48F]">
              Enter 3D Studio <span aria-hidden="true">↗</span>
            </Link>
            <span className="font-mono text-[11px] tracking-[0.12em] text-[#EDE7DA]/50">SCROLL — THE PARTICLES MORPH WITH YOU</span>
          </div>

          <div className="kinetic-fade mt-14 grid max-w-2xl grid-cols-3 gap-4" style={{ animationDelay: '0.8s' }}>
            {[
              ['06', 'flagship builds'],
              ['17th', 'National Merit, HSC'],
              ['50k+', 'AgriBase records'],
            ].map(([n, label]) => (
              <div key={label} className="glass rounded-2xl px-4 py-4">
                <div className="font-display text-2xl text-[#EDE7DA] sm:text-3xl">{n}</div>
                <div className="mt-1 text-[12px] leading-snug text-[#EDE7DA]/65">{label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 font-mono text-[10px] tracking-[0.3em] text-[#EDE7DA]/45" aria-hidden="true">
          ↓ SCROLL
        </div>
      </section>

      {/* Marquee */}
      <div className="relative z-10 overflow-hidden border-y border-[#EDE7DA]/12 bg-[#050608]/70 py-4 backdrop-blur" aria-hidden="true">
        <div className="marquee-track gap-0">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center">
              {MARQUEE.map((item) => (
                <span key={`${dup}-${item}`} className="flex items-center font-display text-sm tracking-[0.08em] text-[#EDE7DA]/70">
                  <span className="px-5">{item.toUpperCase()}</span><span className="text-[#E6C48F]">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* SELECTED WORK — full chapters, nothing stripped */}
      <main id="selected-work" className="relative z-10 bg-[#050608]/85 backdrop-blur-sm">
        <div className="mx-auto max-w-[1340px] px-[6vw] py-24 md:py-32">
          <ClipReveal>
            <div className="flex flex-col items-start justify-between gap-6 pb-14 sm:flex-row sm:items-end">
              <h2 className="font-display text-[clamp(2.6rem,6vw,5rem)] leading-[0.95] tracking-wide">
                SELECTED<br />WORK
              </h2>
              <Link href="/work" className="inline-flex items-center gap-2 border-b border-[#EDE7DA]/25 pb-1 text-[13.5px] text-[#EDE7DA]/75 transition hover:border-[#E6C48F] hover:text-[#E6C48F]">
                All projects <span aria-hidden="true">→</span>
              </Link>
            </div>
          </ClipReveal>

          <div className="space-y-24 md:space-y-32">
            {FLAGSHIP_PROJECTS.map((project, i) => {
              const plate = PLATES[project.slug] ?? PLATES['living-sylhet-studio'];
              const { accent, glow } = ACCENTS[project.slug] ?? ACCENTS.ottobudget;
              const imageFirst = i % 2 === 0;
              return (
                <article key={project.slug} id={`chapter-${project.slug}`} className="group relative scroll-mt-24">
                  <div className="pointer-events-none absolute -top-8 left-0 font-display text-[clamp(4rem,10vw,8rem)] leading-none text-[#EDE7DA]/08" aria-hidden="true">
                    {project.index}
                  </div>
                  <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
                    <div className={`lg:col-span-7 ${imageFirst ? 'lg:order-1' : 'lg:order-2'}`}>
                      <Link href={project.links.live ?? `/work/${project.slug}`} className="block">
                        <ParallaxFrame distance={22} className="overflow-hidden rounded-3xl border border-[#EDE7DA]/12" innerClassName="transition-transform duration-700 group-hover:scale-[1.04]">
                          <div className="relative aspect-[16/10] w-full" style={{ boxShadow: `0 30px 80px -20px ${glow}` }}>
                            <Image src={plate.src} alt={plate.alt} fill sizes="(min-width: 1024px) 56vw, 88vw" className="object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#050608]/55 via-transparent to-transparent" />
                            <span className="absolute bottom-4 left-4 rounded-full px-3 py-1 font-mono text-[11px] tracking-[0.12em]" style={{ background: glow, color: '#050608' }}>
                              {project.year} — {project.slug.toUpperCase()}
                            </span>
                            {plate.placeholder && (
                              <span className="absolute right-4 top-4 rounded-full border border-[#E6C48F]/50 bg-[#050608]/80 px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-[#E6C48F]">
                                PLACEHOLDER PLATE — REAL PHOTO COMING
                              </span>
                            )}
                          </div>
                        </ParallaxFrame>
                      </Link>
                    </div>

                    <div className={`lg:col-span-5 ${imageFirst ? 'lg:order-2' : 'lg:order-1'}`}>
                      <ClipReveal>
                        <h3 className="font-serif text-[clamp(2.4rem,4vw,3.6rem)] leading-[1.0] tracking-[-0.02em]">
                          <Link href={`/work/${project.slug}`} className="transition-colors hover:text-[#E6C48F]">{project.title}</Link>
                        </h3>
                        {project.subtitle && (
                          <p className="mt-2 font-serif italic text-[clamp(1.3rem,2vw,1.7rem)]" style={{ color: accent }}>{project.subtitle}</p>
                        )}
                        <p className="mt-6 text-[15px] leading-[1.75] text-[#EDE7DA]/80">{project.summary}</p>
                        <p className="mt-4 text-[14px] leading-[1.7] text-[#EDE7DA]/65">
                          <span className="font-mono text-[11px] tracking-[0.16em] text-[#E6C48F]">THE PROBLEM — </span>
                          {project.problem}
                        </p>
                        <ul className="mt-5 space-y-2">
                          {project.craftHighlights.slice(0, 3).map((h) => (
                            <li key={h} className="flex gap-2 text-[14px] leading-[1.6] text-[#EDE7DA]/75">
                              <span className="text-[#E6C48F]" aria-hidden="true">✦</span>{h}
                            </li>
                          ))}
                        </ul>
                        <div className="mt-6 flex flex-wrap gap-2">
                          {project.specs.map((s) => (
                            <span key={s.label} className="glass rounded-full px-3 py-1.5 font-mono text-[11px] tracking-[0.04em] text-[#EDE7DA]/80">{s.label}: {s.value}</span>
                          ))}
                        </div>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {project.stack.map((s) => (
                            <span key={s} className="rounded-full border border-[#EDE7DA]/15 px-3 py-1 text-[12px] text-[#EDE7DA]/65">{s}</span>
                          ))}
                        </div>
                        <div className="mt-8 flex flex-wrap gap-3">
                          <Link href={`/work/${project.slug}`} className="inline-flex items-center gap-2 rounded-full border px-6 py-3 text-[13.5px] transition hover:bg-[#E6C48F] hover:text-[#050608]" style={{ borderColor: `${accent}66`, color: accent }}>
                            Explore case study <span aria-hidden="true">→</span>
                          </Link>
                          {project.links.live && (
                            <Link href={project.links.live} className="inline-flex items-center gap-2 rounded-full border border-[#EDE7DA]/20 px-6 py-3 text-[13.5px] text-[#EDE7DA]/80 transition hover:border-[#E6C48F] hover:text-[#E6C48F]">
                              Open live <span aria-hidden="true">↗</span>
                            </Link>
                          )}
                        </div>
                      </ClipReveal>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Hands-on instruments — clickable, from the case-study pages */}
          <section aria-label="Hands-on instruments" className="mt-28 md:mt-36">
            <ClipReveal>
              <h2 className="font-display text-[clamp(2rem,4.5vw,3.4rem)] leading-[0.98]">HANDS-ON.<br /><span className="text-[#E6C48F]">DON&apos;T JUST READ IT — TOUCH IT.</span></h2>
              <p className="mt-4 max-w-[62ch] text-[15px] leading-[1.7] text-[#EDE7DA]/75">
                The same interactive instruments from the case studies, right here. Drag, toggle, and try the finance vault and the lyric cinema pipeline.
              </p>
            </ClipReveal>
            <div className="mt-10 space-y-10">
              <OttoBudgetInstrument />
              <VellumInstrument />
            </div>
          </section>

          {/* Archive / supporting work */}
          <section aria-label="More work" className="mt-28 md:mt-36">
            <ClipReveal>
              <div className="flex flex-col items-start justify-between gap-6 pb-10 sm:flex-row sm:items-end">
                <h2 className="font-display text-[clamp(2rem,4.5vw,3.4rem)] leading-[0.98]">MORE WORK<br /><span className="text-[#E6C48F]">AND EXPERIMENTS.</span></h2>
                <Link href="/work" className="inline-flex items-center gap-2 border-b border-[#EDE7DA]/25 pb-1 text-[13.5px] text-[#EDE7DA]/75 transition hover:border-[#E6C48F] hover:text-[#E6C48F]">
                  Full work index <span aria-hidden="true">→</span>
                </Link>
              </div>
            </ClipReveal>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {SUPPORTING_PROJECTS.map((p) => (
                <article key={p.slug} className="glass tilt-card rounded-3xl p-7 transition hover:-translate-y-1.5">
                  <h3 className="font-serif text-[1.6rem] leading-tight">{p.title}</h3>
                  <p className="mt-2 font-serif italic text-[1.05rem] text-[#E6C48F]">{p.tagline}</p>
                  <p className="mt-3 text-[14.5px] leading-[1.7] text-[#EDE7DA]/80">{p.summary}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.stack.map((s) => (
                      <span key={s} className="rounded-full border border-[#EDE7DA]/15 px-3 py-1 text-[12px] text-[#EDE7DA]/65">{s}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Writing */}
          <section aria-label="Writing" className="mt-28 md:mt-36">
            <ClipReveal>
              <h2 className="font-display text-[clamp(2rem,4.5vw,3.4rem)] leading-[0.98]">WRITING.</h2>
            </ClipReveal>
            <div className="mt-10 divide-y divide-[#EDE7DA]/12 border-y border-[#EDE7DA]/12">
              {ESSAYS.map((essay) => (
                <Link key={essay.slug} href={`/writing/${essay.slug}`} className="group flex flex-col gap-2 py-7 transition sm:flex-row sm:items-baseline sm:justify-between">
                  <span>
                    <span className="font-serif text-[1.5rem] leading-tight transition-colors group-hover:text-[#E6C48F]">{essay.title}</span>
                    <span className="mt-1 block text-[14px] text-[#EDE7DA]/65">{essay.excerpt}</span>
                  </span>
                  <span className="shrink-0 font-mono text-[11px] tracking-[0.12em] text-[#EDE7DA]/50">{essay.publishedAt} · {essay.readingTimeMinutes} MIN</span>
                </Link>
              ))}
            </div>
          </section>

          {/* About / timeline */}
          <section aria-label="About" className="mt-28 md:mt-36">
            <ClipReveal>
              <h2 className="font-display text-[clamp(2rem,4.5vw,3.4rem)] leading-[0.98]">ABOUT — <span className="text-[#E6C48F]">QUIET. DISCIPLINED. DEDICATED.</span></h2>
              <p className="mt-5 max-w-[62ch] text-[15px] leading-[1.7] text-[#EDE7DA]/80">{PROFILE.about.intro}</p>
            </ClipReveal>
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {TIMELINE.map((entry) => (
                <div key={entry.id} className="glass rounded-3xl p-7">
                  <p className="font-mono text-[11px] tracking-[0.16em] text-[#E6C48F]">{entry.period.toUpperCase()} · {entry.kind.toUpperCase()}</p>
                  <h3 className="mt-3 font-serif text-[1.4rem] leading-tight">{entry.title}</h3>
                  <p className="mt-1 text-[13.5px] text-[#EDE7DA]/65">{entry.organization} — {entry.location}</p>
                  <p className="mt-3 text-[14.5px] leading-[1.7] text-[#EDE7DA]/80">{entry.summary}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Studio — full-bleed, same theme */}
          <section aria-label="Sylhet 3D Studio" className="mt-28 md:mt-36">
            <ClipReveal>
              <Link href="/studio" className="group block overflow-hidden rounded-3xl border border-[#EDE7DA]/12">
                <div className="relative aspect-[16/9] w-full overflow-hidden md:aspect-[21/9]">
                  <Image src="/media/hero-sylhet-studio.jpg" alt="Rainy evening inside the procedural Three.js Sylhet 3D Studio desk" fill sizes="88vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050608]/80 via-[#050608]/10 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-6 sm:p-10">
                    <p className="font-mono text-[11px] tracking-[0.22em] text-[#E6C48F]">LIVING SYLHET 3D STUDIO</p>
                    <h2 className="mt-3 font-display text-[clamp(1.9rem,4.5vw,3.8rem)] leading-[0.98]">STEP INSIDE THE<br />RAINY SYLHET DESK.</h2>
                  </div>
                  <span className="absolute right-6 top-6 flex h-14 w-14 items-center justify-center rounded-full bg-[#E6C48F] text-xl text-[#050608] transition-transform duration-300 group-hover:rotate-45" aria-hidden="true">↗</span>
                </div>
              </Link>
              <p className="mt-5 max-w-[62ch] text-[15px] leading-[1.7] text-[#EDE7DA]/75">
                {PROFILE.home.studioCallout.body}
              </p>
            </ClipReveal>
          </section>

          <footer className="mt-32 border-t border-[#EDE7DA]/15 pt-20 pb-8 md:mt-40">
            <h2 className="font-display text-[clamp(2.4rem,6.5vw,6rem)] leading-[0.98]">
              LET&apos;S BUILD SOMETHING<br /><span className="text-[#E6C48F]">THAT LASTS.</span>
            </h2>
            <div className="mt-14 flex flex-col justify-between gap-8 border-t border-[#EDE7DA]/10 pt-8 sm:flex-row sm:items-center">
              <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-[14px]">
                <a href="mailto:rafsan2972jani@gmail.com" className="text-[#EDE7DA] transition hover:text-[#E6C48F]">rafsan2972jani@gmail.com</a>
                <a href="https://github.com/rafsan-j" target="_blank" rel="noreferrer" className="text-[#EDE7DA]/70 transition hover:text-[#EDE7DA]">GitHub</a>
                <a href="https://linkedin.com/in/rafsan-jani72" target="_blank" rel="noreferrer" className="text-[#EDE7DA]/70 transition hover:text-[#EDE7DA]">LinkedIn</a>
                <Link href="/contact" className="text-[#EDE7DA]/70 transition hover:text-[#EDE7DA]">Contact</Link>
              </div>
              <p className="font-mono text-[12px] tracking-[0.04em] text-[#EDE7DA]/45">© 2026 Rafsan Jani · Sylhet, Bangladesh</p>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default PremiumExperience;
