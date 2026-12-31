import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Plus, Minus } from "lucide-react"
import { siteConfig } from "@/config/site"
import SectionTitle from "./SectionTitle"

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

        <div className="mt-12 grid lg:grid-cols-[0.72fr_1.28fr] gap-10 lg:gap-16">
          {/* 左侧：当前步骤索引，纯排版 */}
          <div className="lg:sticky lg:top-28 self-start">
            <div className="eyebrow-mono">Step {current.no} / 09</div>
            <div className="mt-3 serif-en text-[60px] md:text-[76px] leading-none text-brand/20 tabular">
              {current.no}
            </div>
            <h3 className="mt-2 serif-display text-[28px] md:text-[34px] text-ink leading-snug">
              {current.title}
            </h3>
            <p className="mt-4 text-[14px] leading-7 text-muted">
              九步制作流程依据建设方案中的课程设计、拍摄、剪辑、动画与交付要求归纳整理。
            </p>
            <div className="mt-7 source-note">来源：建设方案</div>
          </div>

          {/* 右侧：竖向时间轴，无方块 */}
          <div className="relative pl-8 md:pl-10">
            <div className="absolute left-[5px] md:left-[7px] top-3 bottom-3 w-px bg-line" />
            <div className="border-t border-line">
              {steps.map((step, i) => {
                const on = active === i
                return (
                  <div key={step.no} className="relative border-b border-line">
                    <span
                      className={`absolute -left-8 md:-left-10 top-[26px] w-[11px] h-[11px] rounded-full border-2 bg-white transition-all duration-300 ${
                        on ? "border-brand scale-125" : "border-line group-hover:border-brand/50"
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      aria-expanded={on}
                      className="group w-full flex items-center gap-4 py-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded"
                    >
                      <span className={`font-mono text-[12px] tracking-widest ${on ? "text-brand" : "text-muted"}`}>
                        {step.no}
                      </span>
                      <span className={`text-[17px] md:text-[19px] flex-1 transition-colors ${on ? "font-semibold text-brand" : "font-medium text-ink group-hover:text-brand"}`}>
                        {step.title}
                      </span>
                      <span className={`w-7 h-7 grid place-items-center transition-colors ${on ? "text-brand" : "text-muted group-hover:text-brand"}`}>
                        {on ? <Minus size={16} /> : <Plus size={16} />}
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {on && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.24 }}
                          className="overflow-hidden pl-[42px] text-[14px] md:text-[15px] leading-7 text-muted"
                        >
                          <span className="block pb-5">{step.desc}</span>
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
