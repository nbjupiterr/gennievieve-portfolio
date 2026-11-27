import type { GalleryItem, Profile, TabMeta } from '../types'

export const TABS: TabMeta[] = [
  { id: 'home', label: 'Profile', fileName: 'about.me' },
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

export const UPDATE_LOG = [
  { date: '26/11/26', text: 'Site shell + tab panels initialized.' },
  { date: '15/05/26', text: 'nanananana' },
  { date: '01/01/26', text: 'Grid desktop background tuned.' },
]