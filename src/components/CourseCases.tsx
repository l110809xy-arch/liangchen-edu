import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Play, Film, ArrowUpRight } from "lucide-react"
import { siteConfig } from "@/config/site"
import SectionTitle from "./SectionTitle"

const { groups } = siteConfig.courseCases

export default function CourseCases() {
  const [active, setActive] = useState(groups[0].key)
  const group = groups.find((g) => g.key === active) ?? groups[0]

  useEffect(() => {
    const onGroup = (e: Event) => {
      const key = (e as CustomEvent<string>).detail
      if (groups.some((g) => g.key === key)) setActive(key)
    }
    window.addEventListener("lc:course-group", onGroup)
    return () => window.removeEventListener("lc:course-group", onGroup)
  }, [])

  return (
    <section id="courses" className="relative py-16 md:py-24 bg-mist/40">
      <div className="section-shell">
        <SectionTitle
          en="Course Samples"
          title={<>课程案例<span className="text-brand">样片</span></>}
          desc="国家级在线课程与精品课程制作案例，点击封面即可观看课程样片。"
        />

        {/* 分组切换：制作形式进入自建专题页 */}
        <div className="flex flex-wrap gap-2 mb-8">
          {groups.map((g) =>
            g.key === "form" ? (
              <a
                key={g.key}
                href="#/forms"
                className="relative inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-[14px] font-medium bg-brand text-white hover:bg-brand-deep transition-colors"
              >
                {g.label} <ArrowUpRight size={15} />
              </a>
            ) : (
              <button
                key={g.key}
                onClick={() => setActive(g.key)}
                className={`relative px-4 py-2.5 rounded-lg text-[14px] font-medium transition-colors ${
                  active === g.key ? "text-white" : "text-ink-soft bg-white hover:bg-brand-tint hover:text-brand border border-line"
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
            )
          )}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={group.key}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {group.items.map((item, i) => (
              <motion.a
                key={item.name}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.03 }}
                className="group card rounded-xl overflow-hidden bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 block"
              >
                {/* 视频封面 16:9 */}
                <div className="relative w-full aspect-video overflow-hidden bg-brand/5">
                  <img
                    src={item.cover ?? item.qr}
                    alt={`${item.name} 课程样片封面`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  {/* 渐变遮罩 + 播放按钮 */}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="relative flex items-center justify-center w-14 h-14 rounded-full bg-white/90 backdrop-blur shadow-lg group-hover:scale-110 transition-transform">
                      <Play size={22} className="text-brand fill-brand ml-0.5" />
                    </span>
                  </div>
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-ink/55 backdrop-blur text-white text-[11px] tracking-wide">
                    <Film size={12} /> 样片
                  </span>
                </div>
                {/* 课程名 */}
                <div className="p-4">
                  <div className="text-[15px] text-ink font-medium leading-snug min-h-[42px] flex items-start">
                    {item.name}
                  </div>
                  <div className="mt-2 inline-flex items-center gap-1.5 text-[13px] text-brand">
                    <Play size={12} className="fill-brand" /> 点击观看样片
                  </div>
                </div>
              </motion.a>
            ))}
          </motion.div>
        </AnimatePresence>

        <div className="mt-7 flex flex-wrap items-center gap-2 text-[13px] text-muted">
          <Film size={15} className="text-brand" />
          <span>共 {groups.reduce((n, g) => n + g.items.length, 0)} 个课程案例 · 信息来源：公司画册 P.22–24</span>
          <a href="#/forms" className="ml-2 inline-flex items-center gap-1 text-brand hover:underline">
            进入「精品课程 · 制作形式」专题页 <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
    </section>
  )
}
