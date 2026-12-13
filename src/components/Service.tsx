import { motion } from "framer-motion"
import { UsersRound, Video, Camera, WandSparkles } from "lucide-react"
import { siteConfig } from "@/config/site"
import SectionTitle from "./SectionTitle"

const { team, videoTypes, equipment, animation } = siteConfig

function BlockTitle({ icon: Icon, title, source }: { icon: React.ElementType; title: string; source: string }) {
  return (
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-lg bg-brand-tint grid place-items-center text-brand">
          <Icon size={16} />
        </div>
        <span className="text-[13px] font-semibold text-ink">{title}</span>
      </div>
      <span className="source-note">{source}</span>
    </div>
  )
}

export default function Service() {
  return (
    <section className="relative py-16 md:py-24 bg-mist">
      <div className="section-shell">
        <SectionTitle
          en="Service & Team"
          title={<>服务方案与<span className="text-brand">团队</span></>}
          desc={team.intro}
        />

        <div className="grid lg:grid-cols-2 gap-6">
          {/* 团队配置 */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="card rounded-xl p-5 md:p-6 bg-white"
          >
            <BlockTitle icon={UsersRound} title="人员配备" source="P.8–9" />
            <table className="data-table">
              <thead>
                <tr>
                  <th>岗位</th>
                  <th className="w-[18%]">人数</th>
                  <th className="w-[50%]">服务项目</th>
                </tr>
              </thead>
              <tbody>
                {team.members.map((m) => (
                  <tr key={m.role}>
                    <td className="text-ink font-medium">{m.role}</td>
                    <td className="text-brand font-medium tabular">{m.count}</td>
                    <td className="text-[12px]">{m.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>

          {/* 视频制作形式 */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="card rounded-xl p-5 md:p-6 bg-white"
          >
            <BlockTitle icon={Video} title="视频制作形式" source="P.18–24" />
            <div className="space-y-2.5">
              {videoTypes.map((v, i) => (
                <div key={v.name} className="flex gap-3.5 rounded-lg border border-line bg-mist/40 p-3.5">
                  <span className="w-7 h-7 rounded-md bg-white border border-line text-brand grid place-items-center font-mono text-[10px] shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <div className="text-[13px] font-medium text-ink">{v.name}</div>
                    <div className="mt-1 text-[11px] leading-6 text-muted">{v.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* 投入设备 */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="card rounded-xl p-5 md:p-6 bg-white"
          >
            <BlockTitle icon={Camera} title="投入设备" source="方案节选" />
            <div className="space-y-2.5">
              {equipment.map((e) => (
                <div key={e.name} className="rounded-lg border border-line p-3.5">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-[13px] font-medium text-ink">{e.name}</span>
                    <span className="text-[11px] text-brand">{e.model}</span>
                  </div>
                  <div className="mt-1.5 text-[11px] leading-6 text-muted">{e.spec}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* 动画制作 */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="card rounded-xl p-5 md:p-6 bg-white"
          >
            <BlockTitle icon={WandSparkles} title="动画设计制作" source="P.45–47" />
            <p className="text-[12px] leading-7 text-ink-soft">{animation.intro}</p>
            <div className="flex flex-wrap gap-2 mt-4">
              {animation.types.map((t) => (
                <span key={t} className="text-[11px] text-ink-soft bg-mist border border-line px-2.5 py-1 rounded">{t}</span>
              ))}
            </div>
            <div className="mt-5 grid grid-cols-2 gap-x-6">
              {animation.spec.map((s) => (
                <div key={s.k} className="flex justify-between text-[11px] py-2 border-b border-line">
                  <span className="text-muted">{s.k}</span>
                  <span className="text-ink-soft">{s.v}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
