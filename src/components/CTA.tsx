import { motion } from "framer-motion"
import { ArrowRight, Phone } from "lucide-react"
import { siteConfig } from "@/config/site"
import { openContact } from "./ContactDialog"

const { brand } = siteConfig
const { project } = brand

export default function CTA() {
  return (
    <section className="relative bg-ink text-white overflow-hidden">
      {/* 极简装饰：右侧细线圆环（不喧宾夺主） */}
      <div className="pointer-events-none absolute -right-24 -top-24 w-[420px] h-[420px] rounded-full border border-white/[0.07]" />
      <div className="pointer-events-none absolute -right-10 -top-10 w-[300px] h-[300px] rounded-full border border-white/[0.05]" />

      <div className="section-shell relative py-16 md:py-20">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.65 }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-0.5 bg-white/70 rounded-full" />
              <span className="font-mono text-[10px] tracking-[0.22em] text-white/55 uppercase">Let's Work Together</span>
            </div>
            <h2 className="serif-display leading-[1.35] text-[clamp(1.6rem,3.4vw,2.4rem)]">
              聊聊你的<span className="text-white/55">建设需求</span>
            </h2>
            <p className="mt-4 text-[13px] leading-8 text-white/65 max-w-xl">
              从课程规划、资源库建设到成片交付，告诉我们你的目标，我们会给出可落地的方案建议。
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.65, delay: 0.12 }}
            className="flex flex-wrap items-center gap-3 shrink-0"
          >
            <button onClick={openContact} className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md bg-white text-ink text-[13px] font-medium hover:bg-white/90 transition-colors">
              <Phone size={15} /> 咨询热线 <ArrowRight size={15} />
            </button>
            <a href="#cases" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md border border-white/30 text-white text-[13px] font-medium hover:bg-white/10 transition-colors">
              查看项目案例
            </a>
          </motion.div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-2 text-[11px] text-white/40">
          <span>{brand.company}</span>
          <span>{project} · {brand.school}</span>
        </div>
      </div>
    </section>
  )
}
