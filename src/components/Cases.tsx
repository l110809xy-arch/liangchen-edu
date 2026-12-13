import { motion } from "framer-motion"
import { FolderOpen, Boxes } from "lucide-react"
import { siteConfig } from "@/config/site"
import SectionTitle from "./SectionTitle"

const { cases, simulation } = siteConfig

export default function Cases() {
  return (
    <section id="cases" className="relative py-16 md:py-24 bg-mist">
      <div className="section-shell">
        <SectionTitle
          en="Cases & Resources"
          title={<>项目<span className="text-brand">案例</span>与资源</>}
          desc="公司承建的资源库案例（等级严格按建设方案标注）及虚拟仿真实训覆盖领域。"
        />

        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-6">
          {/* 案例表 */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="card rounded-xl overflow-hidden bg-white"
          >
            <div className="px-5 py-4 border-b border-line flex items-center justify-between bg-white">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-brand-tint grid place-items-center text-brand">
                  <FolderOpen size={16} />
                </div>
                <span className="text-[13px] font-semibold text-ink">资源库案例</span>
              </div>
              <span className="source-note">来源：P.76–78</span>
            </div>
            <div className="overflow-x-auto max-h-[520px] overflow-y-auto">
              <table className="data-table min-w-[520px]">
                <thead className="sticky top-0 z-10">
                  <tr>
                    <th className="w-[12%]">序号</th>
                    <th className="w-[34%]">学校</th>
                    <th>资源库名称</th>
                    <th className="w-[14%] text-right">等级</th>
                  </tr>
                </thead>
                <motion.tbody
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.1 }}
                  variants={{ show: { transition: { staggerChildren: 0.04 } } }}
                >
                  {cases.map((c, i) => (
                    <motion.tr
                      key={i}
                      variants={{
                        hidden: { opacity: 0, x: -8 },
                        show: { opacity: 1, x: 0, transition: { duration: 0.4 } },
                      }}
                    >
                      <td className="font-mono text-[11px] text-brand tabular">{String(i + 1).padStart(2, "0")}</td>
                      <td className="text-ink text-[12px] font-medium">{c.school}</td>
                      <td className="text-[12px]">{c.name}</td>
                      <td className="text-right">
                        <span className={c.level === "国家级" ? "text-[10px] text-brand bg-brand-tint px-2 py-1 rounded" : "text-[10px] text-muted bg-mist px-2 py-1 rounded"}>
                          {c.level}
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </motion.tbody>
              </table>
            </div>
            <div className="px-5 py-3 border-t border-line text-[11px] text-muted">
              共 {cases.length} 项案例，等级按原文如实标注。
            </div>
          </motion.div>

          {/* 虚拟仿真 */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="card rounded-xl p-5 md:p-6 bg-white h-fit"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-brand-tint grid place-items-center text-brand">
                  <Boxes size={16} />
                </div>
                <span className="text-[13px] font-semibold text-ink">虚拟仿真实训资源</span>
              </div>
              <span className="source-note">来源：P.67–75</span>
            </div>
            <p className="text-[12px] leading-7 text-muted mb-4">覆盖领域（节选）</p>
            <motion.div
              className="flex flex-wrap gap-2"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              variants={{ show: { transition: { staggerChildren: 0.05 } } }}
            >
              {simulation.map((s) => (
                <motion.span
                  key={s}
                  variants={{ hidden: { opacity: 0, scale: 0.92 }, show: { opacity: 1, scale: 1, transition: { duration: 0.35 } } }}
                  className="text-[11px] text-ink-soft bg-mist border border-line px-2.5 py-1.5 rounded-md hover:border-brand/40 hover:text-brand transition-colors"
                >
                  {s}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
