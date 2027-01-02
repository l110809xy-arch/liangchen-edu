import { useEffect, useRef, useState } from "react"
import { caseHref, slugFromCover } from "@/config/cases"
import { openVideo } from "./VideoPlayerModal"
import { siteConfig } from "@/config/site"
import SectionTitle from "./SectionTitle"

const REMOTE = "https://liangchen-edu.app.workbuddy.host/"

const ICONS = [
  "M3 3h7v7H3z M14 3h7v4h-7z M14 11h7v10h-7z M3 14h7v7H3z",
  "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M8 13h8 M8 17h6",
  "M23 7l-7 5 7 5V7z M1 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V5z",
  "M4 3h16v18H4z M4 7h16 M4 17h16 M8 3v18 M16 3v18",
  "M21 12a9 9 0 1 1-3-6.7 M21 3v6h-6",
  "M4 5h16v14H4z M7 11h4 M13 11h4 M7 15h10",
]

function PlayIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4 2.5l9 5.5-9 5.5z" />
    </svg>
  )
}

function bez(x1: number, y1: number, x2: number, y2: number) {
  const dx = Math.abs(x2 - x1) * 0.48
  const d = x2 > x1 ? dx : -dx
  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${(x1 + d).toFixed(1)} ${y1.toFixed(1)}, ${(x2 - d).toFixed(1)} ${y2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`
}

export default function Timeline() {
  const steps = siteConfig.timeline
  const [active, setActive] = useState(0)
  const mmRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const draw = () => {
      const mm = mmRef.current
      const grid = gridRef.current
      const svg = svgRef.current
      if (!mm || !grid || !svg) return
      const R = mm.getBoundingClientRect()
      const core = grid.querySelector<HTMLElement>(".mm-core")?.getBoundingClientRect()
      if (!R.width || !R.height || !core) return
      svg.setAttribute("viewBox", `0 0 ${R.width} ${R.height}`)
      const mobile = window.innerWidth <= 960
      const parts: string[] = []
      const groups = [...grid.querySelectorAll<HTMLElement>(".mm-group")]

      groups.forEach((g) => {
        const i = Number(g.dataset.i)
        const left = i < 3
        const br = g.querySelector<HTMLElement>(".mm-branch")!.getBoundingClientRect()
        const tw = g.querySelector<HTMLElement>(".mm-twigs")!
        const on = active === i
        const colMain = on ? "#1f5a9e" : "#a8c2df"
        const colSub = on ? "#7eaad9" : "#c9daee"

        if (!mobile) {
          const sy = core.top - R.top + core.height * [0.26, 0.5, 0.74][left ? i : i - 3]
          const sx = left ? core.left - R.left : core.right - R.left
          const tx = left ? br.right - R.left : br.left - R.left
          const ty = br.top - R.top + br.height / 2
          parts.push(`<path d="${bez(sx, sy, tx, ty)}" fill="none" stroke="${colMain}" stroke-width="${on ? 2 : 1.3}"/>`)
          parts.push(`<circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="${on ? 3.2 : 2.4}" fill="${colMain}"/>`)
          const px = left ? br.left - R.left : br.right - R.left
          tw.querySelectorAll<HTMLElement>(".mm-leaf").forEach((lf) => {
            const lr = lf.getBoundingClientRect()
            const lx = left ? lr.right - R.left : lr.left - R.left
            const ly = lr.top - R.top + lr.height / 2
            parts.push(`<path d="${bez(px, ty, lx, ly)}" fill="none" stroke="${colSub}" stroke-width="${on ? 1.4 : 1.1}"/>`)
          })
        } else {
          // 手机端：竖向目录，只绘制阶段到两个样片的短连接，避免长线穿过文字
          const bx = br.left - R.left + br.width * 0.32
          const by = br.bottom - R.top
          tw.querySelectorAll<HTMLElement>(".mm-leaf").forEach((lf) => {
            const lr = lf.getBoundingClientRect()
            const ltx = lr.left - R.left + lr.width * 0.32
            const lty = lr.top - R.top
            parts.push(`<path d="${bez(bx, by, ltx, lty)}" fill="none" stroke="${on ? colMain : colSub}" stroke-width="${on ? 1.5 : 1.1}"/>`)
          })
        }
        g.classList.toggle("active", on)
      })
      svg.innerHTML = parts.join("")
    }

    draw()
    const timer = window.setTimeout(draw, 350)
    window.addEventListener("resize", draw)
    window.addEventListener("load", draw)
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(draw) : null
    if (ro && mmRef.current) ro.observe(mmRef.current)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener("resize", draw)
      window.removeEventListener("load", draw)
      ro?.disconnect()
    }
  }, [active])

  const current = steps[active]

  return (
    <section id="process" className="relative py-16 md:py-24 bg-white">
      <div className="section-shell">
        <SectionTitle
          en="Our Process"
          title={<>服务<span className="text-brand">流程</span></>}
          desc="以每门课 40 节视频为基准，六阶段标准化建设流程。每个阶段分支直达对应环节的代表性样片。"
        />

        <div className="mm" ref={mmRef}>
          <svg className="mm-lines" aria-hidden="true" ref={svgRef} />
          <div className="mm-grid" ref={gridRef}>
            <div className="mm-core">
              <img className="mm-core-logo" src="/logo/logo-icon.png" alt="" />
              <div className="mm-core-en">COURSE BUILD</div>
              <div className="mm-core-t">课程建设流程</div>
              <div className="mm-core-s">6 阶段 · 40 节 / 门</div>
            </div>
            {steps.map((s, i) => (
              <div
                key={s.title}
                data-i={i}
                className={`mm-group ${i < 3 ? "mm-left" : "mm-right"} ${active === i ? "active" : ""}`}
              >
                <div
                  className="mm-branch"
                  role="button"
                  tabIndex={0}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault()
                      setActive(i)
                    }
                  }}
                >
                  <div className="mm-branch-hd">
                    <span className="mm-no">{String(i + 1).padStart(2, "0")}</span>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d={ICONS[i] ?? ICONS[0]} />
                    </svg>
                    <span className="mm-day">
                      {s.day}
                      <small>{s.unit}</small>
                    </span>
                  </div>
                  <div className="mm-title">{s.title}</div>
                  <div className="mm-tag">2 个代表样片</div>
                </div>
                <div className="mm-twigs">
                  {s.samples.map((b) => (
                    <a
                      key={b.name}
                      className="mm-leaf"
                      href={caseHref(slugFromCover(b.cover))}
                      onClick={(e) => { e.preventDefault(); openVideo(slugFromCover(b.cover)) }}
                    >
                      <div className="mm-thumb">
                        <img
                          src={b.cover}
                          alt={b.name}
                          loading="lazy"
                          onError={(e) => {
                            const img = e.currentTarget
                            if (!img.dataset.fallback) {
                              img.dataset.fallback = "1"
                              img.src = REMOTE + b.cover.replace(/^\//, "") + "?sharecode=LSTAUJOQAU"
                            }
                          }}
                        />
                        <span className="mm-play">
                          <PlayIcon />
                        </span>
                      </div>
                      <div>
                        <div className="mm-lname">{b.name}</div>
                        <div className="mm-lmeta">点击播放</div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mm-detail">
          <span className="mm-detail-id">
            STAGE {String(active + 1).padStart(2, "0")} · {current.day} 天
          </span>
          <span className="mm-detail-t">{current.title}</span>
          <p className="mm-detail-d">{current.desc}</p>
        </div>

        <div className="mt-5 text-[13px] text-muted">
          以上天数节点摘自建设方案（以每门课 40 节视频为基准）。<span className="source-note">来源：建设方案 P.10</span>；各阶段下的分支为对应环节的代表性制作形式样片，点击即可在本页直接播放。
        </div>
      </div>
    </section>
  )
}
