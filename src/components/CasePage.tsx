import { useEffect, useState } from "react"
import { ArrowLeft, ArrowUpRight, Phone, Play, RefreshCw, ScanLine } from "lucide-react"
import { caseHref, getCase, relatedCases } from "@/config/cases"
import { getVideos } from "@/config/videos"
import { fetchFreshVideoUrls } from "@/lib/videoUrl"
import { siteConfig } from "@/config/site"
import { Mark } from "./Nav"
import { openContact } from "./ContactDialog"
import { openVideo } from "./VideoPlayerModal"

type Props = { slug: string }

export default function CasePage({ slug }: Props) {
  const item = getCase(slug)
  const related = relatedCases(slug)
  const videos = getVideos(slug)
  const [index, setIndex] = useState(0)
  const [fresh, setFresh] = useState<Record<string, string>>({})
  const [error, setError] = useState(false)
  const [retrying, setRetrying] = useState(false)

  useEffect(() => {
    setIndex(0)
    setError(false)
    setFresh({})
    if (!videos.length) return
    let alive = true
    fetchFreshVideoUrls(videos[0].shortLink).then((map) => {
      if (alive) setFresh(map)
    })
    return () => { alive = false }
  }, [slug])

  if (!item || !videos.length) {
    return (
      <div className="min-h-screen bg-white text-ink font-sans flex flex-col">
        <header className="border-b border-line">
          <div className="section-shell h-[72px] flex items-center justify-between">
            <a href="#/" className="flex items-center gap-2.5">
              <Mark size={36} />
              <span className="text-[16px] font-semibold">良辰文化官网</span>
            </a>
            <a href="#/" className="text-[14px] text-brand inline-flex items-center gap-1.5">
              <ArrowLeft size={15} /> 返回首页
            </a>
          </div>
        </header>
        <main className="section-shell py-24 text-center">
          <div className="eyebrow-mono">404</div>
          <h1 className="mt-4 serif-display text-[32px]">未找到该课程样片</h1>
          <a href="#/forms" className="btn-primary mt-8 inline-flex items-center gap-2 px-6 py-3 text-white rounded-lg">
            查看全部样片 <ArrowUpRight size={16} />
          </a>
        </main>
      </div>
    )
  }

  const current = videos[index]
  const src = fresh[current.base] || current.url

  const retry = async () => {
    setRetrying(true)
    const map = await fetchFreshVideoUrls(current.shortLink)
    setFresh((p) => ({ ...p, ...map }))
    setError(false)
    setRetrying(false)
  }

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

          <nav aria-label="面包屑" className="hidden md:flex items-center gap-2.5 text-[14px] text-muted min-w-0">
            <a href="#/" className="hover:text-brand transition-colors">首页</a>
            <span className="text-line">/</span>
            <a href="#/forms" className="hover:text-brand transition-colors whitespace-nowrap">课程样片</a>
            <span className="text-line">/</span>
            <span className="text-brand font-medium truncate max-w-[300px]">{item.name}</span>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={openContact}
              className="btn-primary hidden md:inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-[14px] font-medium text-white whitespace-nowrap"
            >
              <Phone size={15} /> 咨询热线
            </button>
            <a
              href="#/forms"
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-line text-[14px] text-ink hover:text-brand hover:border-brand/40 transition-colors whitespace-nowrap"
            >
              <ArrowLeft size={15} /> 全部样片
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="py-12 md:py-16 border-b border-line">
          <div className="section-shell">
            <div className="flex flex-wrap items-center gap-3 text-[13px]">
              <span className="eyebrow-mono">{item.groupLabel}</span>
              <span className="text-line">·</span>
              <span className="font-mono text-muted">NO. {String(item.index).padStart(2, "0")}</span>
              <span className="text-line">·</span>
              <span className="text-muted">共 {videos.length} 个视频 · 信息来源：公司画册 P.22–24</span>
            </div>

            <h1 className="mt-5 serif-display text-[32px] md:text-[50px] leading-[1.25] text-ink max-w-4xl">
              {item.name}
            </h1>

            <div className="mt-10 grid lg:grid-cols-[1.35fr_0.65fr] gap-10 lg:gap-14 items-start">
              {/* 页面内直接播放，不跳转 */}
              <div>
                <div className="w-full aspect-video bg-black relative">
                  <video
                    key={src}
                    src={src}
                    poster={item.cover}
                    controls
                    playsInline
                    preload="metadata"
                    onError={() => setError(true)}
                    className="w-full h-full object-contain"
                  />
                  {error && (
                    <div className="absolute inset-0 bg-black/80 text-white flex flex-col items-center justify-center gap-3 px-6 text-center">
                      <div className="text-[14px]">播放地址暂时失效</div>
                      <button
                        type="button"
                        onClick={retry}
                        disabled={retrying}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-brand text-white text-[14px] rounded-lg"
                      >
                        <RefreshCw size={14} className={retrying ? "animate-spin" : ""} />
                        {retrying ? "获取中" : "重新获取播放地址"}
                      </button>
                    </div>
                  )}
                </div>
                <div className="mt-3 flex items-center gap-2 text-[14px] text-ink font-medium">
                  <span className="font-mono text-brand text-[12px]">
                    {String(index + 1).padStart(2, "0")} / {String(videos.length).padStart(2, "0")}
                  </span>
                  <span>{current.title}</span>
                </div>
              </div>

              <div className="lg:border-l lg:border-line lg:pl-10">
                <div className="eyebrow-mono">Sample Videos</div>
                <h2 className="mt-3 text-[20px] md:text-[22px] font-semibold text-ink leading-snug">
                  本组全部 {videos.length} 个视频
                </h2>
                <p className="mt-2 text-[14px] leading-7 text-muted">
                  点击任一条即可在左侧直接播放，无需跳转外部页面。
                </p>

                <div className="mt-5 border-t border-line max-h-[420px] overflow-y-auto">
                  {videos.map((v, i) => (
                    <button
                      key={`${v.slug}-${i}`}
                      type="button"
                      onClick={() => { setIndex(i); setError(false) }}
                      className={`w-full flex items-center gap-3 py-3 border-b border-line text-left transition-colors ${
                        i === index ? "text-brand font-medium" : "text-ink-soft hover:text-brand"
                      }`}
                    >
                      <span className="font-mono text-[11px] opacity-70 w-6 shrink-0">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <Play size={11} className={i === index ? "fill-brand shrink-0" : "shrink-0 opacity-50"} />
                      <span className="text-[14px] truncate flex-1">{v.title}</span>
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={openContact}
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-line text-[14px] text-ink hover:text-brand hover:border-brand/40 transition-colors"
                >
                  <Phone size={15} /> 咨询更多课程样片
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 同类推荐：点击就地播放 */}
        <section className="py-14 md:py-20">
          <div className="section-shell">
            <div className="flex items-end justify-between gap-4 mb-6">
              <div>
                <div className="eyebrow-mono">More Samples</div>
                <h2 className="mt-2 serif-display text-[24px] md:text-[30px]">继续浏览样片</h2>
              </div>
              <a href="#/forms" className="text-[14px] text-brand inline-flex items-center gap-1 hover:underline whitespace-nowrap">
                全部 36 个样片 <ArrowUpRight size={14} />
              </a>
            </div>

            <div className="border-t border-line">
              {related.map((r) => (
                <a
                  key={r.slug}
                  href={caseHref(r.slug)}
                  onClick={(e) => { e.preventDefault(); openVideo(r.slug) }}
                  className="group flex items-center gap-4 md:gap-6 py-4 border-b border-line hover:pl-2 transition-all"
                >
                  <div className="w-[104px] md:w-[132px] aspect-video overflow-hidden bg-mist shrink-0">
                    <img
                      src={r.cover}
                      alt={r.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-mono text-[11px] text-brand">{r.slug.toUpperCase()}</div>
                    <div className="mt-1 text-[15px] md:text-[16px] text-ink font-medium group-hover:text-brand transition-colors truncate">
                      {r.name}
                    </div>
                  </div>
                  <Play size={15} className="text-muted group-hover:text-brand fill-current shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 bg-mist/50 border-t border-line">
          <div className="section-shell flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <div className="eyebrow-mono">Get in Touch</div>
              <h2 className="mt-2 text-[22px] md:text-[26px] font-semibold">需要更多课程方向与制作形式样片？</h2>
              <p className="mt-2 text-[14px] text-muted">欢迎通过电话或微信联系良辰文化，获取对应课程资料。</p>
            </div>
            <a
              href={siteConfig.contact.wechat.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 text-[14px] text-ink hover:text-brand transition-colors"
            >
              <img src={siteConfig.contact.wechat.qr} alt="微信咨询" className="w-16 h-16 object-contain" />
              <span className="inline-flex items-center gap-1.5 font-medium">
                <ScanLine size={15} className="text-brand" /> 微信咨询
              </span>
            </a>
          </div>
        </section>
      </main>
    </div>
  )
}
