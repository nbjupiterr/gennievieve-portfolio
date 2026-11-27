import { useEffect, useState } from 'react'

export function useImageAspects(urls: string[]) {
  const key = urls.join('\0')
  const [aspects, setAspects] = useState<Record<string, number>>({})

  useEffect(() => {
    let cancelled = false
    setAspects({})

    urls.forEach((url) => {
      const img = new Image()
      img.onload = () => {
        if (cancelled || !img.naturalWidth || !img.naturalHeight) return
        const aspect = img.naturalWidth / img.naturalHeight
        setAspects((prev) =>
          prev[url] === aspect ? prev : { ...prev, [url]: aspect },
        )
      }
      img.src = url
    })

    return () => {
      cancelled = true
    }
  }, [key, urls])

  return aspects
}