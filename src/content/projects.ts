import type { Project, SupportingProject } from './types';

// PREMIUM REBUILD — full content restored, 2026-11-30
// Flagships verified by Rafsan Sir: OttoBudget + Collate confirmed.
// Ujaan = preliminary submission only, NOT a flagship.
// Mess Manager = planned only, NOT built yet.
// Other flagships below are from the Gemini bio he sent (unverified in
// detail) — structure is full, wording is placeholder until he checks it.
// Plates for Collate / AgriBase / ClearRiver are PLACEHOLDER plates
// (existing images reused) — swap in real photos at public/media/
// via src/content/asset-map.ts, no rebuild of the layout needed.

export const FLAGSHIP_PROJECTS: Project[] = [
  {
    slug: 'ottobudget',
    index: '01',
    title: 'OttoBudget',
    subtitle: 'com.OttoBudget',
    tagline:
      'Offline-first native Android personal finance engine with zero-schema encrypted cloud backup and notification-based MFS tracking.',
    summary:
      'Native Kotlin and Jetpack Compose ledger that captures bKash, Nagad, Rocket, and bank alerts without SMS permissions and syncs via a single AES-256-GCM vault.',
    year: 'Ongoing',
    role: 'Creator & Android Engineer',
    category: 'android',
    status: 'active',
    featured: true,
    problem:
      'Most personal finance apps in Bangladesh either force tedious manual logging for every bKash, Nagad, Rocket, and bank transaction or declare broad SMS permissions that trigger Google Play Protect blocks on sideloaded APKs. Users also need encrypted cross-device backup without exposing plaintext financial schemas to a remote database.',
    architecture:
      'Built natively in Kotlin with Jetpack Compose and Room SQLite as the single local source of truth. Automated transaction capture runs through Android NotificationListenerService to parse MFS and bank alerts while staying completely free of READ_SMS and RECEIVE_SMS permissions. Cloud backup serializes local state into a single AES-256-GCM encrypted blob (vault.enc) stored in Supabase Storage with zero server-side table schema.',
    craftHighlights: [
      'Savings Vault with Stealth Mode unlocked via a long-press on the Wallet icon in the concentric dock.',
      'Proportional 7-day spending charts anchored to a strict ৳0 baseline with zero floor distortion.',
      'iOS-style magnifying drum wheel scheduler for recurring entries without soft-keyboard occlusion.',
      'Strict neutral-border Obsidian UI engineered for high legibility and low visual noise.',
    ],
    stack: [
      'Kotlin',
      'Jetpack Compose',
      'Room SQLite',
      'NotificationListenerService',
      'AES-256-GCM',
      'Supabase Storage',
    ],
    specs: [
      { label: 'Storage', value: 'Room SQLite + vault.enc' },
      { label: 'Encryption', value: 'AES-256-GCM' },
      { label: 'Alert Capture', value: 'NotificationListenerService' },
      { label: 'Package', value: 'com.OttoBudget' },
    ],
    links: {},
  },
  {
    slug: 'collate',
    index: '02',
    title: 'Collate',
    subtitle: 'formerly MedSummaryAI',
    tagline:
      'Native Android OCR app that turns photographed medical reports and prescriptions into structured, exportable clinical summaries.',
    summary:
      'Kotlin and Jetpack Compose app that captures medical reports via camera, extracts structured clinical data through OCR, and auto-exports formatted DOCX and PDF summaries.',
    year: 'Ongoing',
    role: 'Creator & Android Engineer',
    category: 'android',
    status: 'active',
    featured: true,
    problem:
      'Paper medical reports and handwritten prescriptions are hard to search, share, and reuse. Patients and families keep folders of photos and paper, and a doctor or pharmacist has to re-read everything from scratch at every visit.',
    architecture:
      'Built natively in Kotlin with Jetpack Compose. Camera capture feeds an OCR pipeline that extracts structured clinical fields — patient, date, tests, values, prescriptions — into a local Room-backed record, then renders formatted DOCX and PDF summaries for sharing and printing. All parsing stays on-device first; exports are generated locally.',
    craftHighlights: [
      'Camera-first capture tuned for crumpled paper, low light, and handwritten prescriptions.',
      'Structured extraction — not just raw OCR text — so summaries are actually usable.',
      'One-tap DOCX and PDF export, formatted for a clinic, not a raw dump.',
      'Local-first records: medical data stays on the phone until the user chooses to share it.',
    ],
    stack: ['Kotlin', 'Jetpack Compose', 'OCR', 'Room SQLite', 'DOCX / PDF Export'],
    specs: [
      { label: 'Input', value: 'Camera · paper reports' },
      { label: 'Extraction', value: 'OCR → structured fields' },
      { label: 'Export', value: 'DOCX · PDF' },
      { label: 'Storage', value: 'Local-first' },
    ],
    links: {},
  },
  {
    slug: 'agribase',
    index: '03',
    title: 'AgriBase',
    subtitle: 'Precision Agriculture Ecosystem',
    tagline:
      'Hybrid data platform turning static government agricultural records into predictive intelligence for Bangladesh.',
    summary:
      'Python/Flask and SQLite platform that extracted and normalized 50,000+ records from 736 tables across seven years (2017–2024) of unstructured government PDFs, with a Bangla-language web interface and Bayesian Regression forecasting.',
    year: '2026',
    role: 'Creator & Data Engineer',
    context: 'Bronze Medalist — Innovation World Cup Bangladesh 2026 (National Round)',
    category: 'ai-systems',
    status: 'shipped',
    featured: true,
    problem:
      'Bangladesh agricultural planning runs on static government records locked in unstructured PDFs. Farmers and planners cannot see yield or profitability trends, so decisions are made on last season’s memory instead of evidence.',
    architecture:
      'Extracted and normalized 50,000+ records from 736 tables across seven years of government PDFs into SQLite. A Flask backend serves a Bangla-language web interface, with Bayesian Regression for localized yield and profitability forecasting, financial risk modeling, and Closed-Loop Farming sustainability protocols.',
    craftHighlights: [
      '50,000+ records normalized from 736 unstructured PDF tables (2017–2024).',
      'Bayesian Regression for localized yield and profitability forecasting.',
      'Bangla-language interface built for the people who actually farm.',
      'Closed-Loop Farming protocols — projected 1.5x yield increase, less post-harvest waste.',
    ],
    stack: ['Python', 'Flask', 'SQLite', 'Bayesian Regression', 'Bangla UI'],
    specs: [
      { label: 'Records', value: '50,000+ · 736 tables' },
      { label: 'Span', value: '2017–2024' },
      { label: 'Forecast', value: 'Bayesian Regression' },
      { label: 'Award', value: 'Bronze · IWC Bangladesh 2026' },
    ],
    links: {},
  },
  {
    slug: 'clearriver',
    index: '04',
    title: 'Project ClearRiver',
    subtitle: 'Biochar water filter + optical clarity analyzer',
    tagline:
      'End-to-end environmental engineering: a carbonized rice-husk biochar water filter paired with an Arduino optical clarity analyzer.',
    summary:
      'Arduino Uno project pairing a carbonized Dinajpur rice-husk biochar water filter with an RGB/LDR optical clarity analyzer, supported by an interactive 3D presentation site and a formal academic research paper.',
    year: 'Ongoing',
    role: 'Creator & Hardware Engineer',
    category: 'hardware',
    status: 'active',
    featured: true,
    problem:
      'Clean water in rural Bangladesh is hard to verify. A filter can look like it works while the water it produces is still unsafe, and there is no cheap, local way to measure clarity on the spot.',
    architecture:
      'A carbonized Dinajpur rice-husk biochar filter does the purification. An Arduino Uno with RGB and LDR sensors measures optical clarity of the filtered water in real time. Results are presented on an interactive Next.js / Three.js site, with a formal academic research paper documenting the method and results.',
    craftHighlights: [
      'Biochar made from local Dinajpur rice husk — waste turned into a filter.',
      'Arduino optical clarity analyzer: RGB + LDR sensors, real-time readings.',
      'Interactive 3D presentation site, not a static poster.',
      'Formal academic research paper alongside the hardware.',
    ],
    stack: ['Arduino Uno', 'RGB / LDR Sensors', 'Biochar Filter', 'Next.js', 'Three.js'],
    specs: [
      { label: 'Filter', value: 'Rice-husk biochar' },
      { label: 'Sensor', value: 'RGB · LDR optical clarity' },
      { label: 'Board', value: 'Arduino Uno' },
      { label: 'Output', value: '3D site + research paper' },
    ],
    links: {},
  },
  {
    slug: 'vellum',
    index: '05',
    title: 'Vellum',
    subtitle: 'Words, given voice',
    tagline:
      'Independent vocal-nasheed YouTube project and contemporary lyric archive powered by a programmatic Remotion video pipeline.',
    summary:
      'Code-driven Remotion v3.0 mastering pipeline generating 9 style-locked 16:9 scenes and 3 vertical Shorts for Qurrat al-Ayn (VLM-2026-001).',
    year: '2026',
    role: 'Creator & Pipeline Engineer',
    context: 'Release VLM-2026-001 — Qurrat al-Ayn',
    category: 'pipeline',
    status: 'shipped',
    featured: true,
    problem:
      'Authoring cohesive, high-bitrate lyric videos across both 16:9 widescreen and 9:16 vertical Shorts by hand makes typography pacing, camera drift, and visual consistency across scenes slow to iterate and difficult to reproduce.',
    architecture:
      'Engineered a programmatic Remotion v3.0 pipeline using --gl=angle GPU rasterization and libx264 CRF 18 encoding. Camera breathing, rack-focus bloom transitions, typography timing, and audio-reactive ribbons are authored declaratively in TypeScript and React to render 9 style-locked 16:9 scenes and 3 vertical Shorts from a single shared codebase.',
    craftHighlights: [
      'Programmatic gimbal camera breathing and rack-focus bloom transitions across scenes.',
      'Custom 3-layer SVG Bezier silk-ribbon visualizer reacting cleanly to vocal phrasing.',
      'Single codebase rendering 9 style-locked 16:9 scenes and 3 vertical Shorts for Qurrat al-Ayn (VLM-2026-001).',
      'Hardware-accelerated --gl=angle rasterization paired with libx264 CRF 18 mastering.',
    ],
    stack: [
      'Remotion v3.0',
      'TypeScript',
      'React',
      'SVG Bezier Graphics',
      'ANGLE GPU Rasterization',
      'FFmpeg (libx264 CRF 18)',
    ],
    specs: [
      { label: 'Pipeline', value: 'Remotion v3.0 (--gl=angle)' },
      { label: 'Encoding', value: 'libx264 CRF 18' },
      { label: 'Release', value: 'VLM-2026-001 (Qurrat al-Ayn)' },
      { label: 'Outputs', value: '9 × 16:9 scenes + 3 Shorts' },
    ],
    links: {},
  },
  {
    slug: 'living-sylhet-studio',
    index: '06',
    title: 'Living Sylhet 3D Studio',
    tagline:
      'Procedural PBR Three.js workspace recreating a rainy Sylhet desk with custom shaders, interactive hardware, and a canvas arcade.',
    summary:
      'Self-contained Three.js studio featuring a GLSL wet-glass rain shader, 78-keycap instanced keyboard, 64-district Bangladesh map, Beamline Breaker, and a dual-sided page-flip notebook.',
    year: '2026',
    role: 'Creator & Graphics Engineer',
    category: 'graphics',
    status: 'shipped',
    featured: true,
    problem:
      'Most 3D web portfolios either weigh down every page with heavy WebGL bundles or rely on static imported meshes with little tactile payoff. The goal was an atmospheric, procedural workspace isolated to its own route so editorial pages stay fast.',
    architecture:
      'Constructed procedurally in Three.js with physically based materials and custom GLSL shaders, mounted on /studio via an isolated full-viewport static document (studio-scene.html) with a same-origin postMessage bridge back to Next.js. Every object on the rainy Sylhet desk—window glass, instanced mechanical keyboard, mid-tower PC, Monitor Light Bar, hollow drawer, and curved page-flip hardcover notebook—is modeled and rigged in code.',
    craftHighlights: [
      'Custom GLSL wet-glass rain shader looking out onto a rainy Sylhet evening.',
      '78-keycap instanced mechanical keyboard, tabletop mid-tower PC, Monitor Light Bar, and hollow interactive drawer.',
      'Real 64-district Bangladesh map mounted directly inside the workspace.',
      'Playable 60 FPS HTML5 canvas arcade (Beamline Breaker) and true 3D curved dual-sided page-flip hardcover notebook.',
    ],
    stack: [
      'Three.js',
      'GLSL',
      'Procedural PBR',
      'InstancedMesh',
      'HTML5 Canvas',
      'TypeScript',
    ],
    specs: [
      { label: 'Route', value: '/studio (isolated)' },
      { label: 'Keyboard', value: '78-keycap InstancedMesh' },
      { label: 'Arcade', value: 'Beamline Breaker (60 FPS)' },
      { label: '2D Bundle Cost', value: '0 KB Three.js on /' },
    ],
    links: {
      live: '/studio',
    },
  },
];

export const SUPPORTING_PROJECTS: SupportingProject[] = [
  {
    slug: 'kairyn',
    title: 'Kairyn',
    tagline:
      'Offline-first Jetpack Compose study planner with home-screen Glance widgets.',
    summary:
      'Built natively in Kotlin and Jetpack Compose with local Room persistence and Jetpack Glance widgets for quick-glance daily study tracking.',
    stack: ['Kotlin', 'Jetpack Compose', 'Room', 'Jetpack Glance'],
  },
  {
    slug: 'ujaan',
    title: 'Ujaan (উজান)',
    tagline:
      'Preliminary submission only — flood-risk harvester dispatch, NOT a flagship.',
    summary:
      'Flood-risk combine-harvester dispatch concept for the Haor Basin. Kept here as an archive entry, not a flagship case study.',
    stack: ['Python', 'OR-Tools CP-SAT', 'Sentinel-1 SAR', 'Offline-First PWA'],
  },
  {
    slug: 'mess-manager',
    title: 'Mess Manager',
    tagline: 'Planned only — not built yet. Shared-living accounting, integer paisa.',
    summary:
      'Planned native Android hostel accounting engine in integer paisa with Hamilton / Largest-Remainder allocation. Design only — no shipped product yet.',
    stack: ['Kotlin', 'Jetpack Compose', 'Integer-Paisa Engine'],
  },
  {
    slug: 'navshift',
    title: 'NavShift',
    tagline:
      'Android utility that monitors and restores accessibility services after power-saving toggles.',
    summary:
      'Lightweight Kotlin utility with home-screen widgets, built on Android Accessibility Services.',
    stack: ['Kotlin', 'Android Accessibility Services'],
  },
  {
    slug: 's-track',
    title: 's_track',
    tagline: 'Personal Learning Management System for university coursework.',
    summary:
      'Next.js / React / Supabase LMS organizing coursework, curated study playlists, roadmaps, and technical notes.',
    stack: ['Next.js', 'React', 'Supabase'],
  },
  {
    slug: 'dcmd-ptr',
    title: 'DCMD & PTR Water Purification',
    tagline:
      'Sustainable water purification: Direct Contact Membrane Distillation + Parabolic Trough solar reflectors.',
    summary:
      'Stockholm Junior Water Prize 2024 concept. Mathematical model: 5 litres of safe drinking water per person per day, using renewable thermal inputs.',
    stack: ['DCMD', 'Parabolic Trough Reflectors', 'Mathematical Modeling'],
  },
  {
    slug: 'dissecting-muons',
    title: 'Dissecting Muons',
    tagline: 'CERN Beamline for Schools (BL4S) experimental proposal.',
    summary:
      'Authored an experimental particle physics research proposal for CERN’s international Beamline for Schools competition.',
    stack: ['Particle Physics', 'Experimental Design'],
  },
  {
    slug: 'haytham-x-one',
    title: 'HAYTHAM X ONE',
    tagline: 'AI-driven renewable energy nexus — solar + hydrogen coordination.',
    summary:
      'Theoretical systems-engineering framework. 1st Prize, RCC Creativity Exhibition (2022); published in Shahi Voice.',
    stack: ['Systems Engineering', 'Solar', 'Hydrogen'],
  },
  {
    slug: 'eco-alchemy',
    title: 'Eco-Alchemy',
    tagline: 'Sustainability and waste-to-energy engineering concept.',
    summary:
      'Environmentally safe resource recovery concept. 1st Prize, RCC Creativity Exhibition (2024).',
    stack: ['Sustainability', 'Waste-to-Energy'],
  },
  {
    slug: 'clinical-prescription',
    title: 'Clinical Prescription & Drug Inventory',
    tagline: 'Local web app for a GP in Dinajpur — searchable drug inventory, prescription writing.',
    summary:
      'Custom HTML/CSS/JavaScript/JSON web application built for a General Practitioner in Dinajpur.',
    stack: ['HTML', 'CSS', 'JavaScript', 'JSON'],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return FLAGSHIP_PROJECTS.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return FLAGSHIP_PROJECTS.filter((p) => p.featured);
}
