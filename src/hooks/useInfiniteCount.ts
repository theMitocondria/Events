import { useEffect, useRef, useState } from 'react'

// Shows `initial` items first, then `step` more each time the sentinel scrolls into view.
export function useInfiniteCount(total: number, initial: number, step: number) {
  const [count, setCount] = useState(initial)
  const sentinelRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const el = sentinelRef.current
    if (!el || count >= total) return
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) setCount((c) => Math.min(c + step, total))
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [count, total, step])

  return { count, sentinelRef }
}
