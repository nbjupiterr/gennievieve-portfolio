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
  status: 'Open · freelance illustration, UI, and front-end',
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

/** Served from /public — Begonia_Gennievieve_Resume.pdf */
export const RESUME_PDF = '/resume.pdf'

export type PlaylistItem = {
  id: string
  title: string
  artist: string
  duration: string
}

export type NowPlayingTrack = {
  id: string
  title: string
  artist: string
  album?: string
  coverUrl: string
  href?: string
  elapsed: string
  remaining: string
  /** Scrub position 0–100 for the decorative player. */
  progress: number
  playlistTitle: string
  playlist: PlaylistItem[]
}

export const NOW_PLAYING: NowPlayingTrack = {
  id: 'touch',
  title: 'Touch',
  artist: 'Ado',
  album: '残夢',
  coverUrl: '/cover.jpeg',
  href: 'https://open.spotify.com/',
  elapsed: '1:53',
  remaining: '-1:20',
  progress: 58,
  playlistTitle: 'focus',
  playlist: [
    { id: 'touch', title: 'Touch', artist: 'Ado', duration: '3:13' },
    { id: 'gira', title: 'Gira Gira', artist: 'Ado', duration: '4:13' },
    { id: 'new-gen', title: 'New Genesis', artist: 'Ado', duration: '3:24' },
    { id: 'unravel', title: 'unravel', artist: 'TK from Ling tosite sigure', duration: '4:00' },
    { id: 'flyday', title: 'Flyday Chinatown', artist: 'Yasuha', duration: '3:09' },
  ],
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

const ILLUSTRATION_FILES = [
  'illus-1.jpg',
  'illus-2.jpg',
  'illus-3.jpg',
  'illus-4.jpg',
  'illus-5.jpg',
  'illus-6.jpg',
  'illus-7.jpg',
  'illus-8.jpg',
  'illus-9.jpg',
]

const GRAPHIC_FILES = [
  'graphic-1.png',
  'graphic-2.webp',
  'graphic-3.webp',
  'graphic-4.webp',
  'graphic-5.png',
  'graphic-6.png',
]

const UI_FRONT_END_FILES = [
  '1-archie.png',
  '2-gate-mcp-hero.png',
  '3-comm-tracker.png',
  '4-jupiter-portfolio.png',
  '5-comm-tracker-user.png',
  '6-aquivus.jpg',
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
  { id: 'canva', name: 'Canva' },
  { id: 'procreate', name: 'Procreate' },
  { id: 'ibis-paint', name: 'Ibis Paint' },
  { id: 'capcut', name: 'CapCut' },
  { id: 'figma', name: 'Figma' },
  { id: 'framer', name: 'Framer' },
  { id: 'sketchup', name: 'SketchUp' },
  { id: 'clip-studio-paint', name: 'Clip Studio Paint' },
]

export const GALLERIES: Record<
  Exclude<import('../types').TabId, 'home'>,
  GalleryItem[]
> = {
  illustrations: worksFromFiles('illustrations', ILLUSTRATION_FILES, 'ill'),
  models3d: worksFromFiles('3d-models', MODELS_3D_FILES, '3d'),
  graphic: worksFromFiles('graphic-design', GRAPHIC_FILES, 'gd'),
  ui: worksFromFiles('ui:front-end', UI_FRONT_END_FILES, 'ui'),
}
