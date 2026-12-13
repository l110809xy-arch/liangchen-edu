import { motion } from "framer-motion"
import { siteConfig } from "@/config/site"

const { budget } = siteConfig

const stats = [
  { value: budget.total, unit: budget.unit, label: "项目总投资", note: "建设方案 P.3" },
  { value: "24", unit: "门", label: "精品课程建设", note: "建设方案 P.3" },
  { value: "10", unit: "个", label: "专业资源库", note: "建设方案 P.3" },
  { value: "11", unit: "院 1 部", label: "建设覆盖范围", note: "建设方案 P.3" },
]

/** 超级符号数字墙：全宽深色带状区，超大衬线数字强化项目规模记忆点，同时打断中段白底板块的节奏 */
export default function NumberWall() {
  return (
    <section className="relative bg-ink text-white overflow-hidden">
      {/* 极简线条装饰 */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.06]">
        <div className="absolute left-1/4 top-0 bottom-0 w-px bg-white" />
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white" />
        <div className="absolute left-3/4 top-0 bottom-0 w-px bg-white" />
      </div>

      <div className="section-shell relative py-14 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-10"
        >
          <span className="w-8 h-0.5 bg-white/70 rounded-full" />
          <span className="font-mono text-[10px] tracking-[0.22em] text-white/55 uppercase">By the numbers</span>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-center lg:text-left"
            >
              <div className="flex items-baseline justify-center lg:justify-start gap-1.5">
                <span className="serif-display text-[clamp(2.6rem,6vw,4.2rem)] leading-none tabular text-white">{s.value}</span>
                <span className="text-[15px] text-brand-light font-medium">{s.unit}</span>
              </div>
              <div className="mt-3 text-[13px] text-white/80">{s.label}</div>
              <div className="mt-1 text-[10px] text-white/35">{s.note}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
