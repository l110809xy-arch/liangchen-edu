import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  MessageSquareText,
  ListTree,
  CalendarCheck2,
  FilePenLine,
  Video,
  Layers3,
  Scissors,
  Sparkles,
  PackageCheck,
} from "lucide-react"
import { siteConfig } from "@/config/site"
import SectionTitle from "./SectionTitle"

const icons = [
  MessageSquareText,
  ListTree,
  CalendarCheck2,
  FilePenLine,
  Video,
  Layers3,
  Scissors,
  Sparkles,
  PackageCheck,
]

export default function ProductionFlow() {
  const [active, setActive] = useState(0)
  const steps = siteConfig.productionProcess
  const current = steps[active] ?? steps[0]

  return (
    <section id="production" className="relative py-16 md:py-24 bg-white">
      <div className="section-shell">
        <SectionTitle
          en="Content Production"
          title={<>内容<span className="text-brand">制作</span></>}
          desc="从需求沟通到后期合成，九步衔接的课程资源制作流程。点击任一步骤查看详细说明。"
        />

        <div className="relative">
          {/* 贯穿细线（桌面端） */}
          <div className="hidden lg:block absolute left-[5%] right-[5%] top-[42px] h-px bg-line" />

          <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-x-2 gap-y-6 relative">
            {steps.map((step, i) => {
              const Icon = icons[i] ?? MessageSquareText
              const on = active === i
              return (
                <button
                  key={step.no}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={on}
                  className="group flex flex-col items-center text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-lg"
                >
                  <span className="font-mono text-[12px] text-brand/60 tracking-widest mb-2.5">
                    {step.no}
                  </span>
                  <span
                    className={`relative z-10 w-14 h-14 rounded-full grid place-items-center border transition-all duration-300 ${
                      on
                        ? "bg-brand text-white border-brand scale-105"
                        : "bg-white text-brand border-line group-hover:border-brand/50 group-hover:bg-brand-tint"
                    }`}
                  >
                    <Icon size={22} strokeWidth={1.5} />
                  </span>
                  <span
                    className={`mt-3 text-[15px] transition-colors ${
                      on ? "font-semibold text-brand" : "font-medium text-ink group-hover:text-brand"
                    }`}
                  >
                    {step.title}
                  </span>
                </button>
              )
            })}
          </div>

          {/* 按需展开的完整说明：原文一条不删 */}
          <div className="mt-10 bg-mist/70 border border-line/70 rounded-xl px-6 py-5 md:px-8 md:py-6 min-h-[110px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.no}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[13px] text-brand">{current.no} / 09</span>
                  <h3 className="text-[17px] font-semibold text-ink">{current.title}</h3>
                </div>
                <p className="mt-2 text-[15px] leading-7 text-muted max-w-3xl">{current.desc}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-6 text-[13px] text-muted">
          以上环节依据建设方案中的课程设计、拍摄、剪辑、动画与交付要求归纳整理。
          <span className="source-note ml-2">来源：建设方案</span>
        </div>
      </div>
    </section>
  )
}
