import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { QrCode, ExternalLink } from "lucide-react"
import { siteConfig } from "@/config/site"
import SectionTitle from "./SectionTitle"

const { groups } = siteConfig.courseCases

export default function CourseCases() {
  const [active, setActive] = useState(groups[0].key)
  const group = groups.find((g) => g.key === active) ?? groups[0]

  return (
    <section id="courses" className="relative py-16 md:py-24 bg-white">
      <div className="section-shell">
        <SectionTitle
          en="Course Samples"
          title={<>课程案例<span className="text-brand">样片</span></>}
          desc="国家级在线课程与精品课程制作案例，扫描二维码即可查看课程样片。"
        />

        {/* 分组切换 */}
        <div className="flex flex-wrap gap-2 mb-8">
          {groups.map((g) => (
            <button
              key={g.key}
              onClick={() => setActive(g.key)}
              className={`relative px-4 py-2.5 rounded-lg text-[14px] font-medium transition-colors ${
                active === g.key ? "text-white" : "text-ink-soft bg-mist hover:bg-brand-tint hover:text-brand"
              }`}
            >
              {active === g.key && (
                <motion.span
                  layoutId="course-tab"
                  className="absolute inset-0 bg-brand rounded-lg"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">{g.label}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={group.key}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4"
          >
            {group.items.map((item, i) => (
              <motion.a
                key={item.qr}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: i * 0.025 }}
                whileHover={{ y: -4 }}
                className="group card rounded-xl p-4 bg-white flex flex-col items-center text-center hover:border-brand/40 hover:shadow-lg transition-shadow"
              >
                <div className="relative w-full aspect-square max-w-[132px] rounded-lg bg-white border border-line p-2 overflow-hidden">
                  <img
                    src={item.qr}
                    alt={`${item.name} 课程样片二维码`}
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <div className="mt-3 text-[13px] text-ink leading-relaxed min-h-[38px] flex items-start justify-center">
                  {item.name}
                </div>
                <div className="mt-2 inline-flex items-center gap-1 text-[12px] text-brand opacity-0 group-hover:opacity-100 transition-opacity">
                  <ExternalLink size={12} /> 查看样片
                </div>
              </motion.a>
            ))}
          </motion.div>
        </AnimatePresence>

        <div className="mt-6 flex items-center gap-2 text-[13px] text-muted">
          <QrCode size={15} className="text-brand" />
          <span>共 {groups.reduce((n, g) => n + g.items.length, 0)} 个课程案例 · 信息来源：公司画册 P.22–24</span>
        </div>
      </div>
    </section>
  )
}
