import { motion } from "framer-motion"
import { siteConfig } from "@/config/site"
import SectionTitle from "./SectionTitle"

export default function ProductionFlow() {
  return (
    <section id="production" className="relative py-16 md:py-24 bg-white">
      <div className="section-shell">
        <SectionTitle
          en="Content Production"
          title={<>内容<span className="text-brand">制作</span></>}
          desc="从需求沟通到后期合成，九步衔接的课程资源制作流程。"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-0">
          {siteConfig.productionProcess.map((step, i) => (
            <motion.div
              key={step.no}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.04 }}
              className="group relative border-t border-line py-6 pr-4"
            >
              <div className="flex items-baseline gap-3">
                <span className="serif-en text-[32px] leading-none text-brand/35 group-hover:text-brand transition-colors tabular">
                  {step.no}
                </span>
                <h3 className="text-[16px] font-semibold text-ink">{step.title}</h3>
              </div>
              <p className="mt-3 text-[14px] leading-7 text-muted">{step.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-6 text-[13px] text-muted">
          以上环节依据建设方案中的课程设计、拍摄、剪辑、动画与交付要求归纳整理。
          <span className="source-note ml-2">来源：建设方案</span>
        </div>
      </div>
    </section>
  )
}
