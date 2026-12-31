import { motion } from "framer-motion"
import { siteConfig } from "@/config/site"
import SectionTitle from "./SectionTitle"

const columns = [0, 1, 2, 3].map((c) =>
  siteConfig.simulation.filter((_, i) => i % 4 === c),
)

export default function Simulation() {
  return (
    <section id="simulation" className="relative py-16 md:py-24 bg-mist">
      <div className="section-shell">
        <SectionTitle
          en="Virtual Simulation"
          title={<>虚拟仿真<span className="text-brand">实训</span></>}
          desc="虚拟仿真实训资源覆盖的领域与方向，依据建设方案整理。"
        />

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mt-10 grid lg:grid-cols-[0.55fr_1.45fr] gap-10 lg:gap-16 border-t border-line pt-9"
        >
          <div>
            <div className="eyebrow-mono">Directions</div>
            <div className="mt-3 serif-en text-[56px] leading-none text-brand tabular">20</div>
            <div className="mt-2 text-[15px] text-ink font-medium">个实训方向</div>
            <div className="mt-5 source-note">来源：建设方案 P.67–75</div>
          </div>

          {/* 文字目录：无边框无方块，以细竖线与排版建立秩序 */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-7 md:divide-x md:divide-line">
            {columns.map((col, ci) => (
              <ul key={ci} className="space-y-3 md:pl-6 first:md:pl-0">
                {col.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[14px] leading-6 text-ink-soft hover:text-brand transition-colors"
                  >
                    <span className="mt-[9px] w-1.5 h-1.5 rounded-full bg-brand/40 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
