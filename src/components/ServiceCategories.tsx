import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowUpRight, ChevronDown } from "lucide-react"
import { siteConfig } from "@/config/site"
import SectionTitle from "./SectionTitle"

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

        {/* 编辑式目录：以编号、字号与细分割线建立层次，不用方块卡片 */}
        <div className="mt-12 border-t border-line">
          {siteConfig.serviceCategories.map((cat, i) => {
            const isFeatured = "featured" in cat && cat.featured
            const isOpen = openDesc === cat.no
            const href = isFeatured ? "#/forms" : cat.href
            return (
              <motion.div
                key={cat.no}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.04 }}
                className="border-b border-line"
              >
                <div className="group grid grid-cols-[44px_1fr_auto] md:grid-cols-[76px_minmax(0,1fr)_minmax(0,0.9fr)_auto] gap-3 md:gap-8 items-start md:items-center py-6 md:py-7">
                  <div className="pt-1 font-mono text-[13px] md:text-[14px] text-brand tracking-widest">
                    {cat.no}
                  </div>

                  <a href={href} className="focus:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded">
                    <h3 className="serif-display text-[22px] md:text-[28px] leading-tight text-ink group-hover:text-brand transition-colors">
                      {cat.title}
                    </h3>
                    <div className="eyebrow-mono mt-1.5">{cat.en}</div>
                  </a>

                  <div className="col-start-2 md:col-start-3 flex flex-wrap gap-x-3 gap-y-1.5">
                    {cat.items.map((item) => (
                      <span key={item} className="text-[13px] text-ink-soft">
                        {item}
                      </span>
                    ))}
                    {"more" in cat && cat.more && (
                      <span className="text-[13px] text-brand font-medium">{cat.more}</span>
                    )}
                  </div>

                  <div className="col-start-3 row-start-1 md:col-start-4 md:row-start-1 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setOpenDesc(isOpen ? null : cat.no)}
                      aria-expanded={isOpen}
                      className="inline-flex items-center gap-1 text-[13px] text-muted hover:text-brand transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded"
                    >
                      <span className="hidden sm:inline">{isOpen ? "收起" : "说明"}</span>
                      <ChevronDown size={15} className={`transition-transform ${isOpen ? "rotate-180" : ""}`} />
                    </button>
                    <a
                      href={href}
                      aria-label={`查看${cat.title}`}
                      className="w-9 h-9 grid place-items-center text-muted group-hover:text-brand group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    >
                      <ArrowUpRight size={18} />
                    </a>
                  </div>
                </div>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.24 }}
                      className="overflow-hidden"
                    >
                      <p className="pb-7 pl-[44px] md:pl-[76px] max-w-3xl text-[14px] leading-7 text-muted">
                        {cat.desc}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
