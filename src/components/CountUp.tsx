import { useEffect, useMemo, useRef, useState } from "react"
import { cn } from "@/lib/utils"

interface CountUpProps {
  /** 目标值，支持纯数字 / 带前导零 / 带单位，如 "148" "07" "640 个" */
  value: string | number
  /** 数字部分的类名（大字、颜色等） */
  className?: string
  /** 单位/后缀部分的类名；留空则与数字相同 */
  suffixClassName?: string
  /** 动画时长 ms */
  duration?: number
  /** 延迟 ms */
  delay?: number
}

const STAGGER = 55

/** 单个数字位的翻滚轮：0→9 转一圈后停在目标数字，快速收敛避免中间态被定格误读 */
function OdometerDigit({
  target,
  start,
  delay,
  duration,
}: {
  target: number
  start: boolean
  delay: number
  duration: number
}) {
  // 一圈 0-9 + 目标数字：保留翻滚观感，同时把动画窗口压到最短
  const reel = useMemo(() => {
    const arr: number[] = []
    for (let n = 0; n <= 9; n++) arr.push(n)
    arr.push(target)
    return arr
  }, [target])
  const finalIndex = reel.length - 1

  const [pos, setPos] = useState(0)

  useEffect(() => {
    if (!start) return
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setPos(finalIndex)
      return
    }
    const t = window.setTimeout(() => setPos(finalIndex), delay)
    return () => window.clearTimeout(t)
  }, [start, delay, finalIndex])

  return (
    <span className="odo-col">
      <span
        className="odo-reel"
        style={{ transform: `translateY(calc(-1 * ${pos} * var(--odo-h)))`, transitionDuration: `${duration}ms` }}
      >
        {reel.map((n, i) => (
          <span className="odo-cell" key={i}>
            {n}
          </span>
        ))}
      </span>
    </span>
  )
}

/**
 * 进入视口时数字像里程表一样逐位翻滚到目标值。
 * 自动解析 value 中的数字、前导零与前后缀；尊重 reduced-motion。
 * 仅用于首屏/成果区的大数字——表格与卡片内的小数字请用静态文本，避免翻滚中间帧被误读。
 */
export default function CountUp({
  value,
  className,
  suffixClassName,
  duration = 750,
  delay = 0,
}: CountUpProps) {
  const raw = String(value)
  const m = raw.match(/^(\D*)(\d+)(\D*)$/)
  const prefix = m?.[1] ?? ""
  const numStr = m?.[2] ?? "0"
  const suffix = m?.[3] ?? ""

  const digits = numStr.split("").map((d) => parseInt(d, 10) || 0)

  const ref = useRef<HTMLSpanElement>(null)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node || started) return
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setStarted(true)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started) {
          setStarted(true)
          observer.disconnect()
        }
      },
      { threshold: 0.25 }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [started])

  return (
    <span ref={ref} className={cn("tabular odo", className)}>
      {prefix}
      {digits.map((d, i) => (
        <OdometerDigit
          key={i}
          target={d}
          start={started}
          delay={delay + i * STAGGER}
          duration={duration}
        />
      ))}
      {suffix && (
        <span className={suffixClassName ? cn("tabular", suffixClassName) : undefined}>{suffix}</span>
      )}
    </span>
  )
}
