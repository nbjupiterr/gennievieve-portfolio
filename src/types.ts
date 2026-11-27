export type TabId =
  | 'home'
  | 'illustrations'
  | 'models3d'
  | 'graphic'
  | 'ui'

export type TabMeta = {
  id: TabId
  label: string
  fileName: string
}

export type SocialIconId = 'email' | 'github' | 'linkedin'

export type GalleryItem = {
  id: string
  title: string
  year: string
  tags: string[]
  /** swap for real asset paths in /public or imports */
  thumbUrl: string
}

export type Profile = {
  name: string
  handle: string
  handleUrl: string
  role: string
  location: string
  university: string
  year: string
  email: string
  phone: string
  phoneTel: string
  status: string
  timeZoneIana: string
  timeZoneLabel: string
  bio: string
  avatarUrl: string
  avatarIdleUrl: string
  bannerUrl: string
  tags: string[]
  links: { label: string; href: string; icon: SocialIconId }[]
}