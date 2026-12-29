import { motion } from "framer-motion"
import { ArrowUpRight, MonitorPlay, Film, WandSparkles, Boxes, LibraryBig, Award } from "lucide-react"
import { siteConfig } from "@/config/site"
import SectionTitle from "./SectionTitle"

const icons = [MonitorPlay, Film, WandSparkles, Boxes, LibraryBig, Award]

export default function ServiceCategories() {
  return (
    <section id="services" className="relative py-16 md:py-24 bg-white">
      <div className="section-shell">
        <SectionTitle
          en="Service Categories"
          title={<>服务<span className="text-brand">分类</span></>}
          desc="围绕课程资源建设与制作，形成六类服务方向。点击任一分类可查看对应内容与案例。"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {siteConfig.serviceCategories.map((cat, i) => {
            const Icon = icons[i] || MonitorPlay
            const isFeatured = "featured" in cat && cat.featured
            const group = "group" in cat ? cat.group : undefined
            return (
              <motion.a
                key={cat.no}
                href={cat.href}
                onClick={() => {
                  if (group) window.dispatchEvent(new CustomEvent("lc:course-group", { detail: group }))
                }}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className={`card card-hover rounded-xl p-6 flex flex-col group ${
                  isFeatured ? "lg:col-span-1 bg-brand-tint/40 border-brand/25" : "bg-white"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg grid place-items-center ${isFeatured ? "bg-brand text-white" : "bg-brand-tint text-brand"}`}>
                      <Icon size={19} />
                    </div>
                    <span className="font-mono text-[13px] text-brand">{cat.no}</span>
                  </div>
                  <ArrowUpRight size={17} className="text-muted group-hover:text-brand group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>

                <h3 className="mt-5 text-[18px] font-semibold text-ink group-hover:text-brand transition-colors">{cat.title}</h3>
                <div className="eyebrow-mono mt-1">{cat.en}</div>
                <p className="mt-3 text-[14px] leading-7 text-muted flex-1">{cat.desc}</p>

                <div className="mt-5 pt-4 border-t border-line flex flex-wrap gap-1.5">
                  {cat.items.map((item) => (
                    <span key={item} className="text-[12px] text-ink-soft bg-mist border border-line px-2 py-1 rounded">
                      {item}
                    </span>
                  ))}
                  {"more" in cat && cat.more && (
                    <span className="text-[12px] text-brand bg-brand-tint px-2 py-1 rounded">{cat.more}</span>
                  )}
                </div>
              </motion.a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
