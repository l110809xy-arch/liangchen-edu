import { motion } from "framer-motion"
import { Boxes } from "lucide-react"
import { siteConfig } from "@/config/site"
import SectionTitle from "./SectionTitle"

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
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="card rounded-xl p-6 md:p-8 bg-white"
        >
          <div className="flex items-center gap-2.5 mb-6">
            <div className="w-8 h-8 rounded-lg bg-brand-tint grid place-items-center text-brand">
              <Boxes size={16} />
            </div>
            <span className="text-[15px] font-semibold text-ink">实训方向</span>
            <span className="source-note ml-auto">来源：建设方案 P.67–75</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {siteConfig.simulation.map((item) => (
              <div
                key={item}
                className="rounded-lg border border-line bg-mist/50 px-3.5 py-3 text-[14px] text-ink-soft hover:border-brand/40 hover:text-brand hover:bg-brand-tint/40 transition-colors"
              >
                {item}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
