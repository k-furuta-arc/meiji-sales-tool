import { useEffect, useRef, useState } from 'react'

/**
 * 0 から target までを滑らかにカウントアップする数値。
 * prefers-reduced-motion が有効な場合は即座に最終値を返す。
 */
export function useCountUp(target: number, duration = 950): number {
  const [value, setValue] = useState(0)
  const raf = useRef<number | undefined>(undefined)

  useEffect(() => {
    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setValue(target)
      return
    }
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      setValue(Math.round(target * eased))
      if (t < 1) raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current)
    }
  }, [target, duration])

  return value
}
