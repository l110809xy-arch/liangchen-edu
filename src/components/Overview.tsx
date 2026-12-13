import { motion } from "framer-motion"
import { FileSpreadsheet, Video, BookOpenText, ListChecks } from "lucide-react"
import { siteConfig } from "@/config/site"
import SectionTitle from "./SectionTitle"

const { budget, contents } = siteConfig

const icons = [Video, BookOpenText, ListChecks]

export default function Overview() {
  return (
    <section id="overview" className="relative py-16 md:py-24 bg-mist">
      <div className="section-shell">
        <SectionTitle
          en="Project Overview"
          title={<>项目<span className="text-brand">概览</span></>}
          desc={budget.note}
        />

        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-8">
          {/* 预算表 */}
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
                  <FileSpreadsheet size={16} />
                </div>
                <div>
                  <div className="text-[13px] font-semibold text-ink">预算明细</div>
                  <div className="text-[11px] text-muted">高等职业教育项目库项目</div>
                </div>
              </div>
              <span className="source-note">来源：建设方案 P.3</span>
            </div>
            <div className="overflow-x-auto">
              <table className="data-table min-w-[560px]">
                <thead>
                  <tr>
                    <th>支出项目</th>
                    <th className="text-right">单位</th>
                    <th className="text-right">数量</th>
                    <th className="text-right">单价(万)</th>
                    <th className="text-right">金额(万)</th>
                  </tr>
                </thead>
                <tbody>
                  {budget.items.map((item) => (
                    <tr key={item.name}>
                      <td className="text-ink font-medium">{item.name}</td>
                      <td className="text-right">{item.unit}</td>
                      <td className="text-right tabular">{item.qty}</td>
                      <td className="text-right tabular">{item.price}</td>
                      <td className="text-right tabular text-brand font-semibold">{item.amount}</td>
                    </tr>
                  ))}
                  <tr className="bg-brand-tint/50">
                    <td className="text-ink font-semibold">合计</td>
                    <td></td><td></td><td></td>
                    <td className="text-right tabular text-brand text-base font-semibold">{budget.total}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* 建设内容概览 */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-3"
          >
            {contents.map((c, i) => {
              const Icon = icons[i] || Video
              return (
                <div key={c.name} className="card card-hover rounded-xl px-5 py-4 flex items-center gap-4 bg-white">
                  <div className="w-11 h-11 rounded-lg bg-brand-tint grid place-items-center text-brand shrink-0">
                    <Icon size={20} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[13px] font-semibold text-ink">{c.name}</div>
                    <div className="text-[11px] text-muted mt-0.5 leading-5">{c.summary}</div>
                  </div>
                  <span className="serif-en text-2xl font-semibold text-brand whitespace-nowrap tabular">{c.unit}</span>
                </div>
              )
            })}
            <div className="pt-2 text-[11px] text-muted leading-6">
              覆盖 11 院 1 部、10 个二级学院，各建设单元按方案分配资源。
              <span className="source-note block mt-1">来源：建设方案 P.3</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
