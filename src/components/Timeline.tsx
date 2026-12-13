import { motion } from "framer-motion"
import { siteConfig } from "@/config/site"
import SectionTitle from "./SectionTitle"

export default function Timeline() {
  return (
    <section id="process" className="relative py-16 md:py-24 bg-white">
      <div className="section-shell">
        <SectionTitle
          en="Our Process"
          title={<>服务<span className="text-brand">流程</span></>}
          desc="以每门课 40 节视频为基准，六阶段标准化建设流程。"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {siteConfig.timeline.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.5 }}
              className="card card-hover rounded-xl p-5 bg-white relative"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-baseline gap-1.5">
                  <span className="serif-en text-3xl font-semibold text-brand leading-none tabular">{step.day}</span>
                  <span className="text-[12px] text-muted">{step.unit}</span>
                </div>
                <span className="w-8 h-8 rounded-full bg-brand-tint text-brand grid place-items-center font-mono text-[11px] font-semibold">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="my-4 h-px bg-line" />
              <h3 className="text-[14px] font-semibold text-ink mb-2">{step.title}</h3>
              <p className="text-[12px] leading-6 text-muted">{step.desc}</p>
            </motion.div>
          ))}
        </div>
        <div className="mt-5 text-[11px] text-muted">
          以上天数节点摘自建设方案（以每门课 40 节视频为基准）。<span className="source-note">来源：建设方案 P.10</span>
        </div>
      </div>
    </section>
  )
}
