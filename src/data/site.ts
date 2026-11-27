import type { GalleryItem, Profile, TabMeta } from '../types'

export const TABS: TabMeta[] = [
  { id: 'home', label: 'Profile', fileName: 'about.me' },
  { id: 'illustrations', label: 'Illustrations', fileName: 'illus.dir' },
  { id: 'models3d', label: '3D Models', fileName: 'models.obj' },
  { id: 'graphic', label: 'Graphic Design', fileName: 'print.psd' },
  { id: 'ui', label: 'UI / Front-end', fileName: 'ui.tsx' },
]

export const PROFILE: Profile = {
  name: 'Gennievieve Cerafica Begonia',
  handle: '@gennievievebegonia',
  handleUrl: 'https://www.linkedin.com/in/gennievieve-begonia-a07402410/',
  role: 'Digital Artist · UI Design · Front-end Developer',
  location: 'Quezon City, Philippines',
  university: 'Quezon City University',
  year: 'BS IT · 4th year (2023 – present)',
  email: 'begonia.gennievieve.cerafica@gmail.com',
  phone: '+63 945 430 7453',
  phoneTel: '+639454307453',
  timeZoneIana: 'Asia/Manila',
  timeZoneLabel: 'GMT+8',
  bio: `Digital artist, UI designer, and front-end developer with 100+ illustration commissions and internship experience in 3D modeling (SketchUp) and graphic design at Hytec Power Inc. I ship responsive sites with HTML, CSS, TypeScript, and Next.js, and design flows in Figma.`,
  avatarUrl: '/1by1.png',
  avatarIdleUrl: '/profile-idle.png',
  bannerUrl: '/cover.jpeg',
  tags: [
    'digital-art',
    'illustration',
    'ui-design',
    'front-end',
    'sketchup',
    'figma',
    'typescript',
    'next.js',
  ],
  links: [
    {
      label: 'Email',
      href: 'mailto:begonia.gennievieve.cerafica@gmail.com',
      icon: 'email',
    },
    {
      label: 'GitHub',
      href: 'https://github.com/nbjupiterr',
      icon: 'github',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/gennievieve-begonia-a07402410/',
      icon: 'linkedin',
    },
  ],
}

/** Served from /public — resume.pdf */
export const RESUME_PDF = '/resume.pdf'

export const RESUME_DISPLAY_NAME = 'BEGONIA, GENNIEVIEVE C. – RESUME'

export type NowPlaying = {
  playlistTitle: string
  /** From Spotify: Share → Embed → copy the iframe `src`. */
  spotifyEmbedSrc: string
  href?: string
}

export const NOW_PLAYING: NowPlaying = {
  playlistTitle: 'am',
  spotifyEmbedSrc:
    'https://open.spotify.com/embed/album/78bpIziExqiI9qztvNFlQu?utm_source=generator&theme=0',
  href: 'https://open.spotify.com/album/78bpIziExqiI9qztvNFlQu',
}

function publicAsset(folder: string, filename: string) {
  return `/${folder}/${encodeURIComponent(filename)}`
}

function worksFromFiles(
  folder: string,
  files: string[],
  idPrefix: string,
  year = '2025',
): GalleryItem[] {
  return files.map((file, index) => ({
    id: `${idPrefix}-${index + 1}`,
    title: `Work ${String(index + 1).padStart(2, '0')}`,
    year,
    tags: [],
    thumbUrl: publicAsset(folder, file),
  }))
}

const ILLUSTRATION_WORKS: { file: string; title: string }[] = [
  { file: 'illus-1.jpg', title: 'Personal Illustration' },
  { file: 'illus-2.jpg', title: 'Commissioned Art' },
  { file: 'illus-3.jpg', title: 'Commissioned Art' },
  { file: 'illus-4.jpg', title: 'Commissioned Art' },
  { file: 'illus-5.jpg', title: 'Commissioned Art' },
  { file: 'illus-6.jpg', title: 'Commissioned Art' },
  { file: 'illus-7.jpg', title: 'Commissioned Art' },
  { file: 'illus-8.jpg', title: 'Character Design' },
  { file: 'illus-9.jpg', title: 'Character Design' },
]

const GRAPHIC_WORKS: { file: string; title: string }[] = [
  { file: 'graphic-1.png', title: 'Educational Tour Social Media Asset' },
  { file: 'graphic-2.webp', title: 'Hytec Wuri Ad' },
  { file: 'graphic-3.webp', title: 'Hytec Wuri Ad' },
  { file: 'graphic-4.webp', title: 'Hytec Wuri Ad' },
  { file: 'graphic-5.png', title: 'Cybertech Textbooks' },
  { file: 'graphic-6.png', title: 'Cybertech Textbooks' },
]

const UI_WORKS: { file: string; title: string }[] = [
  { file: '1-archie.png', title: 'Q-Arch – Research Repository Hub' },
  { file: '2-gate-mcp-hero.png', title: 'Gate-MCP – Limit Token Usage' },
  { file: '3-comm-tracker.png', title: 'Orbit by Jupiter – Comission Tracker' },
  { file: '4-jupiter-portfolio.png', title: 'Jupiter – Artist Portfolio' },
  { file: '5-comm-tracker-user.png', title: 'Orbit by Jupiter – Client View' },
  { file: '6-aquivus.jpg', title: 'Aquivus – Irrigation System' },
]

const MODELS_3D_FILES = [
  '3d-1.png',
  '3d-2.png',
  '3d-3.png',
  '3d-4.png',
  '3d-5.png',
  '3d-6.png',
  '3d-7.png',
  '3d-8.png',
  '3d-9.png',
  '3d-10.png',
  '3d-11.png',
  '3d-12.png',
  '3d-13.png',
  '3d-14.png',
  '3d-15.png',
  '3d-16.png',
]

export type ToolApp = {
  id: string
  name: string
}

export const TOOL_APPS: ToolApp[] = [
  { id: 'procreate', name: 'Procreate' },
  { id: 'ibis-paint', name: 'Ibis Paint' },
  { id: 'clip-studio-paint', name: 'Clip Studio Paint' },
  { id: 'sketchup', name: 'SketchUp' },
  { id: 'canva', name: 'Canva' },
  { id: 'figma', name: 'Figma' },
  { id: 'framer', name: 'Framer' },
  { id: 'capcut', name: 'CapCut' },
]

export const GALLERIES: Record<
  Exclude<import('../types').TabId, 'home'>,
  GalleryItem[]
> = {
  illustrations: ILLUSTRATION_WORKS.map((work, index) => ({
    id: `ill-${index + 1}`,
    title: work.title,
    year: '2025',
    tags: [],
    thumbUrl: publicAsset('illustrations', work.file),
  })),
  models3d: worksFromFiles('3d-models', MODELS_3D_FILES, '3d'),
  graphic: GRAPHIC_WORKS.map((work, index) => ({
    id: `gd-${index + 1}`,
    title: work.title,
    year: '2025',
    tags: [],
    thumbUrl: publicAsset('graphic-design', work.file),
  })),
  ui: UI_WORKS.map((work, index) => ({
    id: `ui-${index + 1}`,
    title: work.title,
    year: '2025',
    tags: [],
    thumbUrl: publicAsset('ui:front-end', work.file),
  })),
}
