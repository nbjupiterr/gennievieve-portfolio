import { siFramer, siSketchup } from 'simple-icons'

type ToolIconProps = {
  id: string
}

const SIMPLE_ICONS = {
  framer: siFramer,
  sketchup: siSketchup,
} as const

const ASSET_ICONS: Record<string, string> = {
  canva: '/tools/canva.svg',
  figma: '/tools/figma.svg',
  procreate: '/tools/procreate.png',
  'ibis-paint': '/tools/ibis-paint.svg',
  capcut: '/tools/capcut.svg',
  'clip-studio-paint': '/tools/clip-studio-paint.png',
}

export function ToolIcon({ id }: ToolIconProps) {
  const simple = SIMPLE_ICONS[id as keyof typeof SIMPLE_ICONS]
  if (simple) {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="tool-icon__svg"
        role="img"
      >
        <path d={simple.path} fill={`#${simple.hex}`} />
      </svg>
    )
  }

  const src = ASSET_ICONS[id]
  if (src) {
    const rounded = id === 'ibis-paint'
    return (
      <img
        src={src}
        alt=""
        className={`tool-icon__img${rounded ? ' tool-icon__img--rounded' : ''}`}
        decoding="async"
      />
    )
  }

  return null
}