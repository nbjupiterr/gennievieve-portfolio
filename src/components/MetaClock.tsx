import { useEffect, useState } from 'react'

type MetaClockProps = {
  timeZone: string
  label: string
}

function formatTime(date: Date, timeZone: string) {
  return new Intl.DateTimeFormat('en-PH', {
    timeZone,
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(date)
}

export function MetaClock({ timeZone, label }: MetaClockProps) {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const tick = () => setNow(new Date())
    tick()
    const id = window.setInterval(tick, 1000)
    return () => window.clearInterval(id)
  }, [])

  const display = formatTime(now, timeZone)

  return (
    <time className="meta-clock meta-clock--stacked" dateTime={now.toISOString()}>
      <span className="meta-clock__time">{display}</span>
      <span className="meta-clock__zone">{label}</span>
    </time>
  )
}