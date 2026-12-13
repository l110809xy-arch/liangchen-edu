import { motion } from "framer-motion"
import { ShieldCheck, BadgeCheck, Clock3, CheckCircle2 } from "lucide-react"
import { siteConfig } from "@/config/site"
import SectionTitle from "./SectionTitle"

const { promises, quality } = siteConfig

export default function Guarantee() {
  return (
    <section id="promise" className="relative py-16 md:py-24 bg-white">
      <div className="section-shell">
        <SectionTitle
          en="Promise & Quality"
          title={<>服务承诺与<span className="text-brand">质量保证</span></>}
          desc={quality.intro}
        />

        <div className="grid lg:grid-cols-2 gap-6">
          {/* 服务承诺 */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="card rounded-xl p-5 md:p-6 bg-white"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-brand-tint grid place-items-center text-brand">
                  <ShieldCheck size={16} />
                </div>
                <span className="text-[13px] font-semibold text-ink">服务承诺</span>
              </div>
              <span className="source-note">来源：P.55–56</span>
            </div>
            <div className="space-y-3">
              {promises.map((p, i) => (
                <div key={i} className="flex gap-3">
                  <CheckCircle2 size={15} className="text-brand mt-0.5 shrink-0" />
                  <span className="text-[12px] leading-6 text-ink-soft">{p}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* 质量保证 */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-4"
          >
            <div className="card rounded-xl p-5 md:p-6 bg-white">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-brand-tint grid place-items-center text-brand">
                    <BadgeCheck size={16} />
                  </div>
                  <span className="text-[13px] font-semibold text-ink">质量保证措施</span>
                </div>
                <span className="source-note">来源：P.57–65</span>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                {quality.measures.map((m, i) => (
                  <div key={m.title} className="rounded-lg bg-mist/60 border border-line p-3.5">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] text-brand">{String(i + 1).padStart(2, "0")}</span>
                      <span className="text-[12px] font-medium text-ink">{m.title}</span>
                    </div>
                    <p className="mt-1.5 text-[11px] leading-6 text-muted">{m.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 响应时效 */}
            <div className="rounded-xl p-5 md:p-6 bg-brand text-white">
              <div className="flex items-center gap-2.5 mb-4">
                <Clock3 size={17} />
                <span className="text-[13px] font-semibold">服务响应时效</span>
              </div>
              <div className="space-y-2.5">
                {quality.response.map((r) => (
                  <div key={r.k} className="flex justify-between text-[12px] gap-4 border-b border-white/20 pb-2.5 last:border-0">
                    <span className="text-white/75">{r.k}</span>
                    <span className="text-right font-medium">{r.v}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
