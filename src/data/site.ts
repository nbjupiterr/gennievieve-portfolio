import type { GalleryItem, Profile, TabMeta } from '../types'

export const TABS: TabMeta[] = [
  { id: 'home', label: 'Home', fileName: 'about.me' },
  { id: 'illustrations', label: 'Illustrations', fileName: 'illus.dir' },
  { id: 'models3d', label: '3D Models', fileName: 'models.obj' },
  { id: 'graphic', label: 'Graphic Design', fileName: 'print.psd' },
  { id: 'ui', label: 'UI / Front-end', fileName: 'ui.tsx' },
]

export const PROFILE: Profile = {
  name: 'Gennievieve Begonia',
  handle: '@gennievievebegonia',
  handleUrl: 'https://www.linkedin.com/in/gennievievebegonia/',
  role: 'Designer · Illustrator · Developer',
  location: 'Quezon City, Philippines',
  timeZoneIana: 'Asia/Manila',
  timeZoneLabel: 'GMT+8',
  bio: `Lorem ipsum filler for now. Swap this in src/data/site.ts with your real about text — 
short lines, tags, and links work best in this layout.`,
  avatarUrl: '/1by1.png',
  avatarIdleUrl: '/profile-idle.png',
  bannerUrl:
    'https://images.unsplash.com/photo-1514539075450-4596fab16c49?w=1200&h=320&fit=crop&sat=-100',
  tags: ['illustration', '3d', 'print', 'ui', 'front-end'],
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
      href: 'https://www.linkedin.com/in/gennievievebegonia/',
      icon: 'linkedin',
    },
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
  '1.jpg',
  '2.jpg',
  '3.jpg',
  '4.jpg',
  '5.jpg',
  '6.jpg',
  '7.jpg',
  '7.5.jpg',
  '8.jpg',
  '9.jpg',
]

const GRAPHIC_FILES = [
  '1.webp',
  '2.webp',
  '3.webp',
  '4.png',
  '5.png',
  '6.png',
]

const MODELS_3D_FILES = [
  'Screenshot 2026-11-27 at 8.42.27\u202fAM.png',
  'Screenshot 2026-11-27 at 8.43.23\u202fAM.png',
  'Screenshot 2026-11-27 at 8.44.05\u202fAM.png',
  'Screenshot 2026-11-27 at 8.44.32\u202fAM.png',
  'Screenshot 2026-11-27 at 8.45.02\u202fAM.png',
  'Screenshot 2026-11-27 at 8.45.44\u202fAM.png',
  'Screenshot 2026-11-27 at 8.46.20\u202fAM.png',
  'Screenshot 2026-11-27 at 8.46.50\u202fAM.png',
  'Screenshot 2026-11-27 at 8.47.31\u202fAM.png',
  'Screenshot 2026-11-27 at 8.48.06\u202fAM.png',
  'Screenshot 2026-11-27 at 8.48.14\u202fAM.png',
  'Screenshot 2026-11-27 at 8.48.57\u202fAM.png',
  'Screenshot 2026-11-27 at 8.49.36\u202fAM.png',
  'Screenshot 2026-11-27 at 8.50.00\u202fAM.png',
  'Screenshot 2026-11-27 at 8.50.31\u202fAM.png',
  'Screenshot 2026-11-27 at 8.50.44\u202fAM.png',
  'Screenshot 2026-11-27 at 8.50.53\u202fAM.png',
]

const placeholderThumb = (seed: number) =>
  `https://picsum.photos/seed/mono-${seed}/400/300?grayscale`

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
]

export const GALLERIES: Record<
  Exclude<import('../types').TabId, 'home'>,
  GalleryItem[]
> = {
  illustrations: worksFromFiles('illustrations', ILLUSTRATION_FILES, 'ill'),
  models3d: worksFromFiles('3d-models', MODELS_3D_FILES, '3d'),
  graphic: worksFromFiles('graphic-design', GRAPHIC_FILES, 'gd'),
  ui: [
    {
      id: 'ui-1',
      title: 'Dashboard concept',
      year: '2025',
      tags: ['placeholder'],
      thumbUrl: placeholderThumb(30),
    },
    {
      id: 'ui-2',
      title: 'Mobile flow',
      year: '2024',
      tags: ['placeholder'],
      thumbUrl: placeholderThumb(31),
    },
    {
      id: 'ui-3',
      title: 'Component library',
      year: '2024',
      tags: ['placeholder'],
      thumbUrl: placeholderThumb(32),
    },
  ],
}

export const UPDATE_LOG = [
  { date: '26/11/26', text: 'Site shell + tab panels initialized.' },
  { date: '15/05/26', text: 'nanananana' },
  { date: '01/01/26', text: 'Grid desktop background tuned.' },
]