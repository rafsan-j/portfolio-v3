// Asset map — how real photos swap in later, without a rebuild.
// Every plate below is a PLACEHOLDER (AI plate or reused image) until
// Rafsan Sir sends real photos / screenshots via WhatsApp.
// To swap: drop the real file into public/media/real/ with the name
// in `realFile`, then change the one `plate` path in the matching
// component (listed in `usedBy`). Nothing else changes.

export interface AssetSlot {
  slot: string;
  usedBy: string;
  placeholder: string;
  realFile: string;
  note: string;
}

export const ASSET_SLOTS: AssetSlot[] = [
  {
    slot: 'Hero portrait — Rafsan',
    usedBy: 'PremiumExperience hero / About',
    placeholder: 'none yet (initials monogram)',
    realFile: 'public/media/real/rafsan-portrait.jpg',
    note: 'Real photo, sent later via WhatsApp. Replaces monogram.',
  },
  {
    slot: 'OttoBudget',
    usedBy: 'PremiumExperience + /work/ottobudget',
    placeholder: 'public/media/plate-ottobudget.jpg',
    realFile: 'public/media/real/ottobudget-app.png',
    note: 'Real app screenshots when available.',
  },
  {
    slot: 'Collate',
    usedBy: 'PremiumExperience + /work/collate',
    placeholder: 'public/media/plate-ujaan.jpg (reused)',
    realFile: 'public/media/real/collate-app.png',
    note: 'Placeholder plate is a reused image — swap first.',
  },
  {
    slot: 'AgriBase',
    usedBy: 'PremiumExperience + /work/agribase',
    placeholder: 'public/media/plate-mess-manager.jpg (reused)',
    realFile: 'public/media/real/agribase-dashboard.png',
    note: 'Placeholder plate is a reused image — swap first.',
  },
  {
    slot: 'ClearRiver',
    usedBy: 'PremiumExperience + /work/clearriver',
    placeholder: 'public/media/plate-ujaan.jpg (reused)',
    realFile: 'public/media/real/clearriver-hardware.jpg',
    note: 'Real hardware / filter photos when available.',
  },
  {
    slot: 'Vellum',
    usedBy: 'PremiumExperience + /work/vellum',
    placeholder: 'public/media/plate-vellum.jpg',
    realFile: 'public/media/real/vellum-still.png',
    note: 'Real video still from VLM-2026-001 when available.',
  },
  {
    slot: 'Living Sylhet 3D Studio',
    usedBy: 'PremiumExperience + /work/living-sylhet-studio + /studio',
    placeholder: 'public/media/hero-sylhet-studio.jpg',
    realFile: 'public/media/real/sylhet-studio.png',
    note: 'Real studio render / screenshot when available.',
  },
];
