import { useEffect, useMemo, useState } from 'react'

export function useImageAspects(urls: string[]) {
  const key = urls.join('\0')
  const [aspects, setAspects] = useState<Record<string, number>>({})

  useEffect(() => {
    let cancelled = false
    setAspects({})

    urls.forEach((url) => {
      const img = new Image()
      const finish = (aspect: number) => {
        if (cancelled) return
        setAspects((prev) =>
          prev[url] === aspect ? prev : { ...prev, [url]: aspect },
        )
      }

      img.onload = () => {
        if (!img.naturalWidth || !img.naturalHeight) {
          finish(1)
          return
        }
        finish(img.naturalWidth / img.naturalHeight)
      }
      img.onerror = () => finish(1)
      img.src = url
    })

    return () => {
      cancelled = true
    }
  }, [key, urls])

  const ready = useMemo(
    () => urls.length > 0 && urls.every((url) => aspects[url] != null),
    [urls, aspects],
  )

  return { aspects, ready }
}