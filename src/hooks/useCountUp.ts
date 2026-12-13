import { useEffect, useRef, useState } from "react"

/** 当元素进入视口时，数字从 0 缓动到目标值 */
export function useCountUp(target: number, duration = 1600, start = true) {
  const [value, setValue] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const started = useRef(false)

  useEffect(() => {
    if (!start || started.current) return
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true
          const t0 = performance.now()
          const tick = (now: number) => {
            const p = Math.min((now - t0) / duration, 1)
            // easeOutExpo
            const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p)
            setValue(target * eased)
            if (p < 1) requestAnimationFrame(tick)
          }
          requestAnimationFrame(tick)
          observer.disconnect()
        }
      },
      { threshold: 0.4 }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [target, duration, start])

  return { value, ref }
}
