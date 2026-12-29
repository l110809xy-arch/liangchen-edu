import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowUpRight, MonitorPlay, Film, WandSparkles, Boxes, LibraryBig, Award, ChevronDown } from "lucide-react"
import { siteConfig } from "@/config/site"
import SectionTitle from "./SectionTitle"

const icons = [MonitorPlay, Film, WandSparkles, Boxes, LibraryBig, Award]

export default function ServiceCategories() {
  const [openDesc, setOpenDesc] = useState<string | null>(null)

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
            const isOpen = openDesc === cat.no
            const href = isFeatured ? "#/forms" : cat.href
            return (
              <motion.div
                key={cat.no}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className={`card rounded-xl flex flex-col group ${
                  isFeatured ? "bg-brand-tint/40 border-brand/25" : "bg-white"
                }`}
              >
                <a
                  href={href}
                  className="p-6 pb-4 flex-1 flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-xl"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-11 h-11 rounded-lg grid place-items-center ${isFeatured ? "bg-brand text-white" : "bg-brand-tint text-brand"}`}>
                        <Icon size={20} strokeWidth={1.5} />
                      </div>
                      <span className="font-mono text-[13px] text-brand">{cat.no}</span>
                    </div>
                    <ArrowUpRight size={17} className="text-muted group-hover:text-brand group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>

                  <h3 className="mt-4 text-[18px] font-semibold text-ink group-hover:text-brand transition-colors">{cat.title}</h3>
                  <div className="eyebrow-mono mt-1">{cat.en}</div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {cat.items.map((item) => (
                      <span key={item} className="text-[12px] text-ink-soft bg-mist border border-line px-2 py-1 rounded">
                        {item}
                      </span>
                    ))}
                    {"more" in cat && cat.more && (
                      <span className="text-[12px] text-brand bg-brand-tint px-2 py-1 rounded">{cat.more}</span>
                    )}
                  </div>
                </a>

                <div className="px-6 pb-5">
                  <button
                    type="button"
                    onClick={() => setOpenDesc(isOpen ? null : cat.no)}
                    aria-expanded={isOpen}
                    className="inline-flex items-center gap-1 text-[13px] text-muted hover:text-brand transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded"
                  >
                    {isOpen ? "收起说明" : "服务说明"}
                    <ChevronDown size={14} className={`transition-transform ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden text-[14px] leading-7 text-muted pt-2"
                      >
                        {cat.desc}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
