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
keep the retro OS vibe: short paragraphs, status lines, cred links.`,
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

const placeholderThumb = (seed: number) =>
  `https://picsum.photos/seed/mono-${seed}/400/300?grayscale`

export const GALLERIES: Record<
  Exclude<import('../types').TabId, 'home'>,
  GalleryItem[]
> = {
  illustrations: [
    {
      id: 'ill-1',
      title: 'Character study',
      year: '2025',
      tags: ['ink', 'character'],
      thumbUrl: placeholderThumb(1),
    },
    {
      id: 'ill-2',
      title: 'Editorial spot',
      year: '2025',
      tags: ['editorial'],
      thumbUrl: placeholderThumb(2),
    },
    {
      id: 'ill-3',
      title: 'Personal piece',
      year: '2024',
      tags: ['experimental'],
      thumbUrl: placeholderThumb(3),
    },
    {
      id: 'ill-4',
      title: 'Sketchbook scan',
      year: '2024',
      tags: ['sketch'],
      thumbUrl: placeholderThumb(4),
    },
  ],
  models3d: [
    {
      id: '3d-1',
      title: 'Hard-surface prop',
      year: '2025',
      tags: ['Blender', 'baked'],
      thumbUrl: placeholderThumb(10),
    },
    {
      id: '3d-2',
      title: 'Environment block',
      year: '2024',
      tags: ['low-poly'],
      thumbUrl: placeholderThumb(11),
    },
    {
      id: '3d-3',
      title: 'Material study',
      year: '2024',
      tags: ['PBR'],
      thumbUrl: placeholderThumb(12),
    },
  ],
  graphic: [
    {
      id: 'gd-1',
      title: 'Poster series',
      year: '2025',
      tags: ['print', 'typography'],
      thumbUrl: placeholderThumb(20),
    },
    {
      id: 'gd-2',
      title: 'Brand mockups',
      year: '2024',
      tags: ['identity'],
      thumbUrl: placeholderThumb(21),
    },
    {
      id: 'gd-3',
      title: 'Zine layout',
      year: '2024',
      tags: ['layout'],
      thumbUrl: placeholderThumb(22),
    },
  ],
  ui: [
    {
      id: 'ui-1',
      title: 'Dashboard concept',
      year: '2025',
      tags: ['React', 'design system'],
      thumbUrl: placeholderThumb(30),
    },
    {
      id: 'ui-2',
      title: 'Mobile flow',
      year: '2024',
      tags: ['prototype'],
      thumbUrl: placeholderThumb(31),
    },
    {
      id: 'ui-3',
      title: 'Component library',
      year: '2024',
      tags: ['a11y'],
      thumbUrl: placeholderThumb(32),
    },
  ],
}

export const UPDATE_LOG = [
  { date: '26/11/26', text: 'Site shell + tab panels initialized.' },
  { date: '15/05/26', text: 'nanananana' },
  { date: '01/01/26', text: 'Grid desktop background tuned.' },
]