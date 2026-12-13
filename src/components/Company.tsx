import { motion } from "framer-motion"
import { Building2, Award, Users } from "lucide-react"
import { siteConfig } from "@/config/site"
import SectionTitle from "./SectionTitle"

const { company, brand } = siteConfig

export default function Company() {
  return (
    <section id="company" className="relative py-16 md:py-24 bg-white">
      <div className="section-shell">
        <SectionTitle
          en="About Us"
          title={<>关于<span className="text-brand">良辰文化</span></>}
          desc={brand.company}
        />

        <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-16 items-start">
          {/* 简介 */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 rounded-lg bg-brand-tint grid place-items-center text-brand">
                <Building2 size={18} />
              </div>
              <span className="text-[13px] font-semibold text-ink">公司简介</span>
            </div>
            <p className="text-[14px] leading-8 text-ink-soft">{company.intro}</p>
            <p className="mt-4 text-[14px] leading-8 text-ink-soft">{company.closing}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {["数字化资源", "资源库建设", "精品在线课程", "课程顾问服务"].map((t) => (
                <span key={t} className="text-[11px] text-brand bg-brand-tint px-3 py-1.5 rounded-md">{t}</span>
              ))}
            </div>

            {/* 成果数据 */}
            <p className="mt-8 text-[11px] leading-5 text-brand bg-brand-tint rounded-md px-3 py-2">{company.achievementsNote}</p>
            <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-3">
              {company.achievements.map((a) => (
                <div key={a.label} className="rounded-lg border border-line bg-mist/50 px-4 py-4">
                  <div className="flex items-baseline gap-0.5">
                    <span className="serif-en text-3xl font-semibold text-brand leading-none tabular">{a.value}</span>
                    <span className="text-[13px] text-brand">{a.suffix}</span>
                  </div>
                  <div className="text-[11px] text-muted mt-2">{a.label}</div>
                </div>
              ))}
            </div>
            <div className="source-note mt-3">参与制作项目数据 · 建设方案 P.66–67</div>
          </motion.div>

          {/* 奖项 + 合作院校 */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
            <div className="card rounded-xl p-6 bg-white">
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-9 h-9 rounded-lg bg-brand-tint grid place-items-center text-brand">
                  <Award size={18} />
                </div>
                <div>
                  <div className="text-[13px] font-semibold text-ink">教学能力大赛服务成果</div>
                  <div className="source-note mt-0.5">来源：建设方案 P.67</div>
                </div>
              </div>
              <p className="mb-4 text-[11px] leading-5 text-brand bg-brand-tint rounded-md px-3 py-2">{company.awardsNote}</p>
              <div className="space-y-3.5">
                {company.awards.map((a, i) => (
                  <div key={i} className="flex gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2 shrink-0" />
                    <span className="text-[12px] leading-6 text-ink-soft">{a}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="card rounded-xl p-6 bg-white">
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-9 h-9 rounded-lg bg-brand-tint grid place-items-center text-brand">
                  <Users size={18} />
                </div>
                <div>
                  <div className="text-[13px] font-semibold text-ink">部分合作院校</div>
                  <div className="source-note mt-0.5">来源：建设方案 P.67</div>
                </div>
              </div>
              <motion.div
                className="flex flex-wrap gap-2"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
                variants={{ show: { transition: { staggerChildren: 0.03 } } }}
              >
                {company.partners.map((p) => (
                  <motion.span
                    key={p}
                    variants={{ hidden: { opacity: 0, y: 6 }, show: { opacity: 1, y: 0, transition: { duration: 0.3 } } }}
                    className="text-[11px] text-ink-soft bg-mist border border-line px-2.5 py-1.5 rounded hover:border-brand/40 hover:text-brand transition-colors"
                  >
                    {p}
                  </motion.span>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
