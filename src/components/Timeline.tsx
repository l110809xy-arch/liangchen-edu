import { useEffect, useRef, useState } from "react"
import { siteConfig } from "@/config/site"
import SectionTitle from "./SectionTitle"

const REMOTE = "https://liangchen-edu.app.workbuddy.host/"

function PlayIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4 2.5l9 5.5-9 5.5z" />
    </svg>
  )
}

export default function Timeline() {
  const steps = siteConfig.timeline
  const [active, setActive] = useState(0)
  const fbRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const draw = () => {
      const fb = fbRef.current
      const svg = svgRef.current
      if (!fb || !svg) return
      const R = fb.getBoundingClientRect()
      if (!R.width || !R.height) return
      svg.setAttribute("viewBox", `0 0 ${R.width} ${R.height}`)
      const items = [...fb.querySelectorAll<HTMLElement>(".fb-item")]
      const mobile = window.innerWidth <= 960
      const parts: string[] = []

      if (!mobile) {
        const spineEl = fb.querySelector<HTMLElement>("#fbSpine")
        if (!spineEl) return
        const sy = spineEl.getBoundingClientRect().top - R.top + spineEl.offsetHeight / 2
        const x1 = 92
        const x2 = R.width - 122
        parts.push(`<line x1="${x1}" y1="${sy}" x2="${x2}" y2="${sy}" stroke="#1f5a9e" stroke-width="1.6"/>`)
        parts.push(`<circle cx="${x1}" cy="${sy}" r="3.5" fill="#1f5a9e"/>`)
        parts.push(`<circle cx="${x2}" cy="${sy}" r="4.5" fill="#1f5a9e"/>`)

        items.forEach((el) => {
          const i = Number(el.dataset.i)
          const cr = el.querySelector<HTMLElement>(".fb-card")!.getBoundingClientRect()
          const ax = x1 + (i + 0.5) * (x2 - x1) / 6
          const up = i % 2 === 0
          const cy = up ? cr.bottom - R.top : cr.top - R.top
          const cx = cr.left - R.left + cr.width / 2
          const isActive = el.classList.contains("active")
          const col = isActive ? "#1f5a9e" : "#9cb6d4"
          parts.push(`<circle cx="${ax.toFixed(1)}" cy="${sy}" r="${isActive ? 4 : 3}" fill="${col}"/>`)
          parts.push(`<polyline points="${ax.toFixed(1)},${sy} ${cx.toFixed(1)},${cy.toFixed(1)}" fill="none" stroke="${col}" stroke-width="${isActive ? 1.7 : 1.2}"/>`)

          const br = el.querySelector<HTMLElement>(".fb-twigs")!.getBoundingClientRect()
          const outerY = up ? cr.top - R.top : cr.bottom - R.top
          const railY = up ? br.top - R.top - 9 : br.bottom - R.top + 9
          const railX = br.left - R.left - 7
          parts.push(`<polyline points="${cx.toFixed(1)},${outerY.toFixed(1)} ${cx.toFixed(1)},${railY.toFixed(1)} ${railX.toFixed(1)},${railY.toFixed(1)}" fill="none" stroke="#9cb9db" stroke-width="1.2"/>`)
          el.querySelectorAll<HTMLElement>(".fb-sample").forEach((sp) => {
            const sr = sp.getBoundingClientRect()
            const ty = sr.top - R.top + sr.height / 2
            parts.push(`<polyline points="${railX.toFixed(1)},${railY.toFixed(1)} ${railX.toFixed(1)},${ty.toFixed(1)} ${(br.left - R.left).toFixed(1)},${ty.toFixed(1)}" fill="none" stroke="#9cb9db" stroke-width="1.2"/>`)
          })
        })
      } else {
        const sx = 12
        parts.push(`<line x1="${sx}" y1="12" x2="${sx}" y2="${R.height - 12}" stroke="#1f5a9e" stroke-width="1.6"/>`)
        parts.push(`<circle cx="${sx}" cy="12" r="3.5" fill="#1f5a9e"/>`)
        parts.push(`<circle cx="${sx}" cy="${R.height - 12}" r="4.5" fill="#1f5a9e"/>`)
        items.forEach((el) => {
          const cr = el.querySelector<HTMLElement>(".fb-card")!.getBoundingClientRect()
          const ay = cr.top - R.top + 26
          const cx = cr.left - R.left
          const isActive = el.classList.contains("active")
          const col = isActive ? "#1f5a9e" : "#9cb6d4"
          parts.push(`<circle cx="${sx}" cy="${ay.toFixed(1)}" r="${isActive ? 4 : 3}" fill="${col}"/>`)
          parts.push(`<polyline points="${sx},${ay.toFixed(1)} ${(cx - 10).toFixed(1)},${ay.toFixed(1)} ${cx.toFixed(1)},${(ay + 10).toFixed(1)}" fill="none" stroke="${col}" stroke-width="${isActive ? 1.7 : 1.2}"/>`)

          const br = el.querySelector<HTMLElement>(".fb-twigs")!.getBoundingClientRect()
          const railY = br.top - R.top - 7
          parts.push(`<line x1="${cx.toFixed(1)}" y1="${(cr.bottom - R.top).toFixed(1)}" x2="${cx.toFixed(1)}" y2="${railY.toFixed(1)}" stroke="#9cb9db" stroke-width="1.2"/>`)
          el.querySelectorAll<HTMLElement>(".fb-sample").forEach((sp) => {
            const sr = sp.getBoundingClientRect()
            const tx = sr.left - R.left + sr.width / 2
            parts.push(`<polyline points="${cx.toFixed(1)},${railY.toFixed(1)} ${tx.toFixed(1)},${railY.toFixed(1)} ${tx.toFixed(1)},${(br.top - R.top).toFixed(1)}" fill="none" stroke="#9cb9db" stroke-width="1.2"/>`)
          })
        })
      }
      svg.innerHTML = parts.join("")
    }

    draw()
    window.addEventListener("resize", draw)
    window.addEventListener("load", draw)
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(draw) : null
    if (ro && fbRef.current) ro.observe(fbRef.current)
    const timer = window.setTimeout(draw, 350)
    return () => {
      window.removeEventListener("resize", draw)
      window.removeEventListener("load", draw)
      window.clearTimeout(timer)
      ro?.disconnect()
    }
  }, [active])

  const renderItem = (s: (typeof steps)[number], i: number) => (
    <div key={s.title} data-i={i} className={`fb-item ${active === i ? "active" : ""}`}>
      <div className="fb-card" role="button" tabIndex={0} onClick={() => setActive(i)}
        onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") setActive(i) }}>
        <div className="fb-card-hd">
          <span className="fb-no">{String(i + 1).padStart(2, "0")}</span>
          <span className="fb-day">{s.day}<small>{s.unit}</small></span>
        </div>
        <div className="fb-title">{s.title}</div>
        <p className="fb-desc">{s.desc}</p>
      </div>
      <div className="fb-twigs">
        {s.samples.map((b) => (
          <a key={b.name} className="fb-sample" href={b.link} target="_blank" rel="noreferrer">
            <div className="fb-thumb">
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
              <span className="fb-play"><PlayIcon /></span>
            </div>
            <div>
              <div className="fb-sname">{b.name}</div>
              <div className="fb-smeta">点击直接播放 ↗</div>
            </div>
          </a>
        ))}
      </div>
    </div>
  )

  return (
    <section id="process" className="relative py-16 md:py-24 bg-white">
      <div className="section-shell">
        <SectionTitle
          en="Our Process"
          title={<>服务<span className="text-brand">流程</span></>}
          desc="以每门课 40 节视频为基准，六阶段标准化建设流程。主脊串联各阶段，分支直达真实样片。"
        />

        <div className="fb" ref={fbRef}>
          <svg className="fb-lines" id="fbLines" ref={svgRef} aria-hidden="true" />
          <div className="fb-row fb-top" id="fbTop">
            {steps.map((s, i) => (i % 2 === 0 ? renderItem(s, i) : null))}
          </div>
          <div className="fb-spine" id="fbSpine">
            <span className="fb-start">课程建设启动</span>
            <span className="fb-head">
              <span className="arrow" />
              <b>课程成片交付</b> 40 节 / 门
            </span>
          </div>
          <div className="fb-row fb-bottom" id="fbBottom">
            {steps.map((s, i) => (i % 2 === 1 ? renderItem(s, i) : null))}
          </div>
        </div>

        <div className="mt-5 text-[13px] text-muted">
          以上天数节点摘自建设方案（以每门课 40 节视频为基准）。<span className="source-note">来源：建设方案 P.10</span>；各阶段下的分支为对应环节的代表性制作形式样片，点击封面可直接打开视频页观看。
        </div>
      </div>
    </section>
  )
}
