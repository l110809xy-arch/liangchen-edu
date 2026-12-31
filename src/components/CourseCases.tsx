import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowUpRight, Film, Play } from "lucide-react"
import { siteConfig } from "@/config/site"
import { caseHref, slugFromCover } from "@/config/cases"
import SectionTitle from "./SectionTitle"

const { groups } = siteConfig.courseCases

export default function CourseCases() {
  const [active, setActive] = useState(groups[0].key)
  const group = groups.find((g) => g.key === active) ?? groups[0]
  const [feature, ...rest] = group.items
  const featureSlug = slugFromCover(feature.cover)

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
          desc="国家级在线课程与精品课程制作案例，点击即可进入良辰官网样片详情页观看。"
        />

        {/* 分组切换：制作形式进入自建专题页 */}
        <div className="flex flex-wrap gap-2 mb-10">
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
            ),
          )}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={group.key}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
          >
            {/* 首推样片：大图横幅，编辑式排版 */}
            <a
              href={caseHref(featureSlug)}
              className="group grid lg:grid-cols-[1.35fr_0.65fr] gap-8 lg:gap-12 items-center pb-10 border-b border-line"
            >
              <div className="relative w-full aspect-video overflow-hidden bg-brand/5">
                <img
                  src={feature.cover ?? feature.qr}
                  alt={`${feature.name} 课程样片封面`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  loading="lazy"
                />
                <span className="absolute inset-0 grid place-items-center">
                  <span className="w-16 h-16 rounded-full bg-white/92 shadow-lift grid place-items-center group-hover:scale-110 transition-transform">
                    <Play size={24} className="text-brand fill-brand ml-0.5" />
                  </span>
                </span>
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 bg-ink/55 backdrop-blur text-white text-[12px] tracking-wide">
                  <Film size={13} /> 代表样片
                </span>
              </div>
              <div>
                <div className="eyebrow-mono">{group.en} · 01 / {String(group.items.length).padStart(2, "0")}</div>
                <h3 className="mt-4 serif-display text-[26px] md:text-[32px] leading-snug text-ink group-hover:text-brand transition-colors">
                  {feature.name}
                </h3>
                <p className="mt-4 text-[15px] leading-7 text-muted">
                  点击进入良辰官网样片详情，可查看课程信息并播放完整样片。
                </p>
                <span className="mt-7 inline-flex items-center gap-2 text-[15px] font-medium text-brand">
                  进入样片详情 <ArrowUpRight size={17} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </span>
              </div>
            </a>

            {/* 其余样片：横向目录列表，不做方块阵列 */}
            <div className="border-b border-line">
              {rest.map((item, i) => {
                const slug = slugFromCover(item.cover)
                return (
                  <a
                    key={item.name}
                    href={caseHref(slug)}
                    className="group flex items-center gap-4 md:gap-7 py-4 border-b border-line last:border-b-0 hover:pl-2 transition-all"
                  >
                    <span className="hidden sm:block font-mono text-[12px] text-brand/70 w-7 shrink-0">
                      {String(i + 2).padStart(2, "0")}
                    </span>
                    <div className="w-[112px] md:w-[148px] aspect-video overflow-hidden bg-brand/5 shrink-0 relative">
                      <img
                        src={item.cover ?? item.qr}
                        alt={`${item.name} 课程样片封面`}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute inset-0 grid place-items-center opacity-0 group-hover:opacity-100 transition-opacity bg-ink/20">
                        <span className="w-9 h-9 rounded-full bg-white/95 grid place-items-center">
                          <Play size={13} className="text-brand fill-brand ml-0.5" />
                        </span>
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[15px] md:text-[16px] text-ink font-medium group-hover:text-brand transition-colors leading-snug">
                        {item.name}
                      </div>
                    </div>
                    <span className="hidden md:inline-flex items-center gap-1 text-[13px] text-muted group-hover:text-brand shrink-0 transition-colors">
                      样片详情 <ArrowUpRight size={14} />
                    </span>
                    <ArrowUpRight size={17} className="text-muted group-hover:text-brand shrink-0 md:hidden" />
                  </a>
                )
              })}
            </div>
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
