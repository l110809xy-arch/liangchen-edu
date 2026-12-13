import { useEffect } from "react"

/**
 * 轻量 3D 倾斜交互
 * 鼠标在按钮/卡片内部移动时，元素随光标位置做轻微 rotateX / rotateY，
 * 像把视角稍微转向左侧或右侧。幅度默认最大 6°，离开后平滑回正。
 *
 * 通过事件委托实现，无需逐个组件改造；同时尊重“减少动态效果”偏好与触屏设备。
 */
export function useTilt() {
  useEffect(() => {
    // 无障碍：用户要求减少动态效果时不启用
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    // 触屏/无悬停设备不启用
    if (window.matchMedia("(hover: none)").matches) return

    const SELECTOR = "button, .btn-primary, .btn-ghost, .card, .card-hover, [data-tilt]"
    const timers = new WeakMap<HTMLElement, number>()
    let current: HTMLElement | null = null

    const reset = (el: HTMLElement | null) => {
      if (!el) return
      el.style.setProperty("--tilt-x", "0deg")
      el.style.setProperty("--tilt-y", "0deg")
      // 保留类，让 transition 平滑回位后再移除，避免“啪”一下跳回
      const t = window.setTimeout(() => el.classList.remove("is-tilting"), 220)
      timers.set(el, t)
    }

    const onMove = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>(SELECTOR)

      if (!el) {
        if (current) {
          reset(current)
          current = null
        }
        return
      }

      if (el !== current) {
        if (current) reset(current)
        current = el
        const prev = timers.get(el)
        if (prev) window.clearTimeout(prev)
        el.classList.add("is-tilting")
      }

      const rect = el.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      const px = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width))
      const py = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height))

      // 允许单个元素通过 data-tilt-max 自定义幅度，默认 6°
      const max = Number(el.dataset.tiltMax || 6)
      const rotateY = (px - 0.5) * 2 * max
      const rotateX = -(py - 0.5) * 2 * max

      el.style.setProperty("--tilt-x", `${rotateX.toFixed(2)}deg`)
      el.style.setProperty("--tilt-y", `${rotateY.toFixed(2)}deg`)
    }

    const onLeave = () => {
      reset(current)
      current = null
    }

    document.addEventListener("pointermove", onMove, { passive: true })
    document.addEventListener("pointerleave", onLeave)
    window.addEventListener("blur", onLeave)

    return () => {
      document.removeEventListener("pointermove", onMove)
      document.removeEventListener("pointerleave", onLeave)
      window.removeEventListener("blur", onLeave)
      reset(current)
    }
  }, [])
}
