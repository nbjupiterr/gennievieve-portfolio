import { useCallback, useEffect, useRef, useState } from 'react'

type ProfileAvatarProps = {
  idleSrc: string
  activeSrc: string
  alt: string
}

/** Internal canvas px — displayed at 72×72 in CSS */
const CANVAS_PX = 128
/** Block size per frame (big → 1 = full res) */
const DEPIXELATE_STEPS = [
  48, 40, 32, 26, 22, 18, 15, 12, 10, 8, 7, 6, 5, 4, 3, 2, 1,
]
const FRAME_MS = 36

type CoverCrop = {
  sx: number
  sy: number
  sw: number
  sh: number
}

function coverCrop(
  imgW: number,
  imgH: number,
  boxW: number,
  boxH: number,
): CoverCrop {
  const scale = Math.max(boxW / imgW, boxH / imgH)
  const sw = boxW / scale
  const sh = boxH / scale
  const sx = (imgW - sw) / 2
  const sy = 0
  return { sx, sy, sw, sh }
}

function drawPixelatedFrame(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  width: number,
  height: number,
  blockPx: number,
) {
  const { sx, sy, sw, sh } = coverCrop(
    img.naturalWidth,
    img.naturalHeight,
    width,
    height,
  )

  const cols = Math.max(1, Math.ceil(width / blockPx))
  const rows = Math.max(1, Math.ceil(height / blockPx))

  const low = document.createElement('canvas')
  low.width = cols
  low.height = rows
  const lowCtx = low.getContext('2d')
  if (!lowCtx) return

  lowCtx.imageSmoothingEnabled = false
  lowCtx.drawImage(img, sx, sy, sw, sh, 0, 0, cols, rows)

  ctx.imageSmoothingEnabled = false
  ctx.clearRect(0, 0, width, height)
  ctx.drawImage(low, 0, 0, cols, rows, 0, 0, width, height)
}

function drawFullFrame(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  width: number,
  height: number,
) {
  const { sx, sy, sw, sh } = coverCrop(
    img.naturalWidth,
    img.naturalHeight,
    width,
    height,
  )

  ctx.imageSmoothingEnabled = true
  ctx.clearRect(0, 0, width, height)
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, width, height)
}

export function ProfileAvatar({ idleSrc, activeSrc, alt }: ProfileAvatarProps) {
  const rootRef = useRef<HTMLSpanElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const activeImgRef = useRef<HTMLImageElement | null>(null)
  const timersRef = useRef<number[]>([])
  const runIdRef = useRef(0)
  const pointerOverRef = useRef(false)

  const [idleReady, setIdleReady] = useState(false)
  const [activeReady, setActiveReady] = useState(false)
  const [phase, setPhase] = useState<'idle' | 'pixels' | 'hold'>('idle')
  const [reducedMotion, setReducedMotion] = useState(false)

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id))
    timersRef.current = []
    runIdRef.current += 1
  }, [])

  const drawStep = useCallback((blockPx: number) => {
    const canvas = canvasRef.current
    const img = activeImgRef.current
    if (!canvas || !img?.complete) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    drawPixelatedFrame(ctx, img, CANVAS_PX, CANVAS_PX, blockPx)
  }, [])

  const runPixelSequence = useCallback(
    (steps: number[], onDone: () => void) => {
      clearTimers()
      const runId = runIdRef.current

      steps.forEach((blockPx, index) => {
        const id = window.setTimeout(() => {
          if (runId !== runIdRef.current) return
          drawStep(blockPx)
          if (index === steps.length - 1) onDone()
        }, index * FRAME_MS)
        timersRef.current.push(id)
      })
    },
    [clearTimers, drawStep],
  )

  const holdSharpOnCanvas = useCallback(() => {
    const canvas = canvasRef.current
    const img = activeImgRef.current
    if (!canvas || !img?.complete) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    drawFullFrame(ctx, img, CANVAS_PX, CANVAS_PX)
    setPhase('hold')
  }, [])

  const reveal = useCallback(() => {
    if (!activeReady) return
    if (reducedMotion) {
      holdSharpOnCanvas()
      return
    }
    setPhase('pixels')
    drawStep(DEPIXELATE_STEPS[0]!)
    runPixelSequence(DEPIXELATE_STEPS, () => holdSharpOnCanvas())
  }, [activeReady, reducedMotion, drawStep, runPixelSequence, holdSharpOnCanvas])

  const conceal = useCallback(() => {
    if (!activeReady) {
      setPhase('idle')
      return
    }
    if (reducedMotion) {
      setPhase('idle')
      return
    }
    setPhase('pixels')
    const reverse = [...DEPIXELATE_STEPS].reverse()
    runPixelSequence(reverse, () => setPhase('idle'))
  }, [activeReady, reducedMotion, runPixelSequence])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    const img = new Image()
    img.src = activeSrc
    img.onload = () => {
      activeImgRef.current = img
      setActiveReady(true)
    }
    return clearTimers
  }, [activeSrc, clearTimers])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    canvas.width = CANVAS_PX
    canvas.height = CANVAS_PX
  }, [])

  const handlePointerEnter = () => {
    pointerOverRef.current = true
    reveal()
  }

  const handlePointerLeave = () => {
    pointerOverRef.current = false
    requestAnimationFrame(() => {
      const el = rootRef.current
      if (pointerOverRef.current || el?.matches(':hover')) return
      conceal()
    })
  }

  const handleBlur = () => {
    if (pointerOverRef.current || rootRef.current?.matches(':hover')) return
    conceal()
  }

  return (
    <span
      ref={rootRef}
      className={`profile-avatar profile-avatar--${phase}${
        idleReady ? '' : ' profile-avatar--loading'
      }`}
      tabIndex={0}
      role="img"
      aria-label={alt}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onFocus={reveal}
      onBlur={handleBlur}
    >
      <canvas
        ref={canvasRef}
        className="profile-avatar__canvas"
        width={CANVAS_PX}
        height={CANVAS_PX}
        aria-hidden="true"
      />
      <img
        className="profile-avatar__idle"
        src={idleSrc}
        alt=""
        width={96}
        height={96}
        draggable={false}
        onLoad={() => setIdleReady(true)}
      />
    </span>
  )
}