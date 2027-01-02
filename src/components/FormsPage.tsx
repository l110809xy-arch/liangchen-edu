import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowLeft, Play, Film, Phone, ScanLine } from "lucide-react"
import { caseHref, slugFromCover } from "@/config/cases"
import { allVideos, getVideos } from "@/config/videos"
import { siteConfig } from "@/config/site"
import { Mark } from "./Nav"
import { openContact } from "./ContactDialog"
import { openVideo, openVideoByBase } from "./VideoPlayerModal"

type TabKey = "all" | "ug" | "col" | "form"

export default function FormsPage() {
  const [tab, setTab] = useState<TabKey>("all")
  const groups = siteConfig.courseCases.groups
  const formGroup = groups.find((g) => g.key === "form") ?? groups[2]
  const allItems = groups.flatMap((g) => g.items.map((item) => ({ ...item, groupLabel: g.label })))
  const filtered = tab === "all"
    ? allItems
    : groups.find((g) => g.key === tab)?.items.map((item) => ({ ...item, groupLabel: "" })) ?? []

  const tabs: { key: TabKey; label: string; count: number }[] = [
    { key: "all", label: "全部样片", count: allItems.length },
    { key: "ug", label: "本科院校 · 国家级在线课程", count: groups[0].items.length },
    { key: "col", label: "高职院校 · 国家级在线课程", count: groups[1].items.length },
    { key: "form", label: "精品课程 · 制作形式", count: formGroup.items.length },
  ]

  return (
    <div className="min-h-screen bg-white text-ink font-sans">
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-line">
        <div className="section-shell flex items-center justify-between h-[72px] gap-4">
          <a href="#/" className="flex items-center gap-2.5 shrink-0">
            <Mark size={36} />
            <div className="leading-tight">
              <div className="text-[16px] font-semibold text-ink">良辰文化官网</div>
              <div className="text-[11px] text-muted tracking-wide">创新教育技术 · 共享优质资源</div>
            </div>
          </a>

          <div className="hidden md:flex items-center gap-3 text-[14px] text-muted">
            <span>首页</span>
            <span className="text-line">/</span>
            <span className="text-brand font-medium">精品课程 · 制作形式</span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={openContact}
              className="btn-primary hidden md:inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-[14px] font-medium text-white whitespace-nowrap"
            >
              <Phone size={15} /> 咨询热线
            </button>
            <a
              href="#/"
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-line text-[14px] text-ink hover:text-brand hover:border-brand/40 transition-colors whitespace-nowrap shrink-0"
            >
              <ArrowLeft size={15} /> 返回首页
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="py-14 md:py-20 bg-white border-b border-line">
          <div className="section-shell">
            <div className="eyebrow">Course Production Forms</div>
            <h1 className="mt-3 serif-display text-[36px] md:text-[52px] leading-tight text-ink">
              精品课程<span className="text-brand">· 制作形式</span>
            </h1>
            <p className="mt-4 text-[16px] leading-8 text-muted max-w-2xl">
              依据公司画册「精品课程 · 制作形式」与课程案例整理。以下为真实制作形式与 {allVideos.length} 个课程视频，点击即可在本页直接播放，无需跳转外部网站。
            </p>
            <div className="mt-8 flex flex-wrap gap-8">
              <div>
                <div className="serif-en text-[38px] leading-none text-brand tabular">12</div>
                <div className="mt-1.5 text-[13px] text-muted">真实制作形式</div>
              </div>
              <div>
                <div className="serif-en text-[38px] leading-none text-brand tabular">{allItems.length}</div>
                <div className="mt-1.5 text-[13px] text-muted">课程案例</div>
              </div>
              <div>
                <div className="serif-en text-[38px] leading-none text-brand tabular">{allVideos.length}</div>
                <div className="mt-1.5 text-[13px] text-muted">可直接播放视频</div>
              </div>
              <div className="self-end text-[13px] text-muted">信息来源：公司画册 P.22–24</div>
            </div>
          </div>
        </section>

        <section className="py-14 md:py-20 bg-mist/40">
          <div className="section-shell">
            <div className="flex items-end justify-between gap-4 mb-8">
              <div>
                <div className="eyebrow-mono">12 Forms</div>
                <h2 className="mt-2 serif-display text-[26px] md:text-[32px] text-ink">制作形式图例</h2>
              </div>
              <div className="hidden sm:block text-[13px] text-muted">点击任一形式，直接播放该形式全部视频</div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {formGroup.items.map((item, i) => (
                <motion.a
                  key={item.name}
                  href={caseHref(slugFromCover(item.cover))}
                  onClick={(e) => { e.preventDefault(); openVideo(slugFromCover(item.cover)) }}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.03 }}
                  className="group card rounded-xl overflow-hidden bg-white hover:shadow-lift hover:-translate-y-0.5 transition-all"
                >
                  <div className="relative aspect-video overflow-hidden bg-brand/5">
                    <img
                      src={item.cover ?? item.qr}
                      alt={`${item.name} 样片封面`}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <span className="absolute inset-0 grid place-items-center">
                      <span className="w-11 h-11 rounded-full bg-white/90 grid place-items-center group-hover:scale-110 transition-transform">
                        <Play size={17} className="text-brand fill-brand ml-0.5" />
                      </span>
                    </span>
                    <span className="absolute top-2.5 left-2.5 font-mono text-[11px] text-white bg-ink/55 px-2 py-0.5 rounded">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="absolute top-2.5 right-2.5 text-[11px] text-white bg-brand/85 px-2 py-0.5 rounded">
                      {getVideos(slugFromCover(item.cover)).length} 个视频
                    </span>
                  </div>
                  <div className="px-4 py-3.5 flex items-center justify-between gap-2">
                    <span className="text-[15px] font-medium text-ink group-hover:text-brand transition-colors">{item.name}</span>
                    <Play size={13} className="text-muted group-hover:text-brand fill-current shrink-0" />
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </section>

        {/* 制作形式下全部真实视频逐条展示，点击即播 */}
        <section className="py-14 md:py-20 bg-white border-b border-line">
          <div className="section-shell">
            <div className="flex items-end justify-between gap-4 mb-8 flex-wrap">
              <div>
                <div className="eyebrow-mono">All Production Form Videos</div>
                <h2 className="mt-2 serif-display text-[26px] md:text-[32px] text-ink">制作形式 · 全部视频</h2>
              </div>
              <div className="text-[13px] text-muted">
                12 种形式共 {formGroup.items.reduce((n, item) => n + getVideos(slugFromCover(item.cover)).length, 0)} 个视频，点击任一条直接播放
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-x-12 gap-y-8">
              {formGroup.items.map((item, fi) => {
                const slug = slugFromCover(item.cover)
                const vids = getVideos(slug)
                return (
                  <div key={item.name}>
                    <div className="flex items-baseline gap-3 pb-3 border-b border-line">
                      <span className="font-mono text-[12px] text-brand">{String(fi + 1).padStart(2, "0")}</span>
                      <h3 className="text-[17px] font-semibold text-ink">{item.name}</h3>
                      <span className="ml-auto font-mono text-[12px] text-muted">{vids.length} 个视频</span>
                    </div>
                    <div className="divide-y divide-line/70">
                      {vids.map((v, vi) => (
                        <button
                          key={`${v.slug}-${vi}`}
                          type="button"
                          onClick={() => openVideoByBase(slug, v.base)}
                          className="group w-full flex items-center gap-3 py-2.5 text-left hover:pl-1.5 transition-all"
                        >
                          <span className="font-mono text-[11px] text-brand/70 w-6 shrink-0">
                            {String(vi + 1).padStart(2, "0")}
                          </span>
                          <Play size={11} className="text-muted group-hover:text-brand fill-current shrink-0" />
                          <span className="text-[14px] text-ink-soft group-hover:text-brand transition-colors truncate flex-1">
                            {v.title}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        <section className="py-14 md:py-20 bg-white">
          <div className="section-shell">
            <div className="flex items-end justify-between gap-4 mb-7 flex-wrap">
              <div>
                <div className="eyebrow-mono">Course Samples</div>
                <h2 className="mt-2 serif-display text-[26px] md:text-[32px] text-ink">全部课程样片</h2>
              </div>
              <div className="text-[13px] text-muted">共 {allItems.length} 个真实课程样片</div>
            </div>

            <div className="flex flex-wrap gap-2 mb-8">
              {tabs.map((t) => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setTab(t.key)}
                  className={`px-4 py-2.5 rounded-lg text-[14px] font-medium transition-colors ${
                    tab === t.key
                      ? "bg-brand text-white"
                      : "bg-white text-ink-soft border border-line hover:bg-brand-tint hover:text-brand"
                  }`}
                >
                  {t.label} <span className="opacity-70 ml-1">{t.count}</span>
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={tab}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="border-t border-line"
              >
                {filtered.map((item, i) => (
                  <a
                    key={`${tab}-${item.name}`}
                    href={caseHref(slugFromCover(item.cover))}
                    onClick={(e) => { e.preventDefault(); openVideo(slugFromCover(item.cover)) }}
                    className="group flex items-center gap-4 md:gap-7 py-4 border-b border-line hover:pl-2 transition-all"
                  >
                    <span className="hidden sm:block font-mono text-[12px] text-brand/70 w-7 shrink-0">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="w-[116px] md:w-[150px] aspect-video overflow-hidden bg-brand/5 shrink-0 relative">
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
                      {item.groupLabel && tab === "all" && (
                        <div className="mt-1 text-[12px] text-muted">{item.groupLabel}</div>
                      )}
                    </div>
                    <span className="hidden md:inline-flex items-center gap-1.5 text-[13px] text-muted group-hover:text-brand shrink-0 transition-colors">
                      <Film size={13} /> 点击播放
                    </span>
                    <Play size={15} className="text-muted group-hover:text-brand fill-current shrink-0" />
                  </a>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        <section className="py-14 md:py-20 bg-mist/40 border-t border-line">
          <div className="section-shell flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <div className="eyebrow-mono">Get in Touch</div>
              <h2 className="mt-2 serif-display text-[28px] md:text-[34px] text-ink">需要更多课程样片？</h2>
              <p className="mt-3 text-[15px] leading-7 text-muted max-w-xl">
                可通过电话或微信联系我们，按课程方向与制作形式获取对应样片。
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={openContact}
                  className="btn-primary inline-flex items-center gap-2 px-5 py-3 rounded-lg text-[15px] font-medium text-white"
                >
                  <Phone size={16} /> 咨询热线
                </button>
                <a
                  href="#/"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-line text-[15px] text-ink hover:text-brand hover:border-brand/40 transition-colors"
                >
                  <ArrowLeft size={16} /> 返回官网首页
                </a>
              </div>
            </div>
            <a
              href={siteConfig.contact.wechat.link}
              target="_blank"
              rel="noopener noreferrer"
              className="card rounded-xl p-4 bg-white flex items-center gap-4 hover:border-brand/40 transition-colors"
            >
              <img src={siteConfig.contact.wechat.qr} alt="良辰文化微信咨询码" className="w-24 h-24 object-contain" />
              <div>
                <div className="inline-flex items-center gap-1.5 text-[15px] font-medium text-ink">
                  <ScanLine size={15} className="text-brand" /> 微信咨询
                </div>
                <div className="mt-1.5 text-[13px] text-muted">扫码或点击添加</div>
              </div>
            </a>
          </div>
        </section>
      </main>
    </div>
  )
}
