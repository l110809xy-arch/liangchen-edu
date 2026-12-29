import { useState, type CSSProperties } from "react"
import { AnimatePresence, motion } from "framer-motion"
import {
  LayoutGrid, FileText, Video, Clapperboard, RefreshCw, Captions,
  ArrowUpRight,
} from "lucide-react"
import { siteConfig } from "@/config/site"
import SectionTitle from "./SectionTitle"

const ICONS = [LayoutGrid, FileText, Video, Clapperboard, RefreshCw, Captions]

const PlayIcon = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5l9 5.5-9 5.5z" fill="currentColor" /></svg>
)

export default function Timeline() {
  const steps = siteConfig.timeline
  const [active, setActive] = useState(0)
  const step = steps[active]
  const pct = (active / (steps.length - 1)) * 100
  const trackStyle = { "--progress": `${pct}%`, "--progress-v": `${pct}%` } as CSSProperties

  return (
    <section id="process" className="relative py-16 md:py-24 bg-white">
      <div className="section-shell">
        <SectionTitle
          en="Our Process"
          title={<>服务<span className="text-brand">流程</span></>}
          desc="以每门课 40 节视频为基准，六阶段标准化建设流程。点击任一节点查看说明与对应样片。"
        />

        <div className="lc-fl-track" style={trackStyle}>
          {steps.map((s, i) => {
            const Icon = ICONS[i] ?? LayoutGrid
            const on = active === i
            return (
              <button
                key={s.title}
                type="button"
                data-tilt-max="0"
                aria-pressed={on}
                onClick={() => setActive(i)}
                className={`lc-fl-node ${on ? "on" : ""}`}
              >
                <div className="lc-fl-day">
                  {s.day}
                  <small>{s.unit}</small>
                </div>
                <span className="lc-fl-hit">
                  <span className="lc-fl-no">{String(i + 1).padStart(2, "0")}</span>
                  <Icon />
                </span>
                <div className="lc-fl-info">
                  <div className="lc-fl-title">{s.title}</div>
                  <div className="lc-fl-count">{s.samples.length} 个样片分支</div>
                </div>
              </button>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="lc-fl-detail"
          >
            <div className="lc-fl-detail-top">
              <div>
                <div className="lc-fl-id">STEP {String(active + 1).padStart(2, "0")} / 06 · {step.day} {step.unit}</div>
                <div className="lc-fl-h">{step.title}</div>
                <p className="lc-fl-desc">{step.desc}</p>
              </div>
              <a
                href={step.samples[0].link}
                target="_blank"
                rel="noreferrer"
                className="lc-fl-watch"
              >
                <span className="w-3.5 h-3.5 inline-block"><PlayIcon /></span>
                观看该环节样片
              </a>
            </div>

            <div className="lc-fl-label">对应制作形式样片 · 点击直接进入视频</div>
            <div className="lc-fl-branches">
              {step.samples.map((item) => (
                <a
                  key={item.name}
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  className="lc-fl-branch group"
                >
                  <div className="lc-fl-cover">
                    <img src={item.cover} alt={item.name} loading="lazy" />
                    <span className="lc-fl-play"><PlayIcon /></span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="lc-fl-bname">{item.name}</div>
                    <div className="lc-fl-bmeta">
                      点击播放样片
                      <ArrowUpRight size={13} className="text-brand" />
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-5 text-[13px] text-muted">
          以上天数节点摘自建设方案（以每门课 40 节视频为基准）。<span className="source-note">来源：建设方案 P.10</span>；分支为对应环节的代表性制作形式样片，点击直接进入视频页。
        </div>
      </div>
    </section>
  )
}
