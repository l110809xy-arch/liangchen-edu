import { motion } from "framer-motion"
import {
  ArrowLeft,
  ArrowUpRight,
  ExternalLink,
  Film,
  Phone,
  Play,
  ScanLine,
} from "lucide-react"
import { caseHref, getCase, relatedCases } from "@/config/cases"
import { siteConfig } from "@/config/site"
import { Mark } from "./Nav"
import { openContact } from "./ContactDialog"

type Props = { slug: string }

export default function CasePage({ slug }: Props) {
  const item = getCase(slug)
  const related = relatedCases(slug)

  if (!item) {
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
        {/* 头部：编辑式左右分栏，无方块卡片 */}
        <section className="py-14 md:py-20 border-b border-line">
          <div className="section-shell">
            <div className="flex flex-wrap items-center gap-3 text-[13px]">
              <span className="eyebrow-mono">{item.groupLabel}</span>
              <span className="text-line">·</span>
              <span className="font-mono text-muted">NO. {String(item.index).padStart(2, "0")}</span>
              <span className="text-line">·</span>
              <span className="text-muted">信息来源：公司画册 P.22–24</span>
            </div>

            <h1 className="mt-5 serif-display text-[32px] md:text-[50px] leading-[1.25] text-ink max-w-4xl">
              {item.name}
            </h1>

            <div className="mt-10 grid lg:grid-cols-[1.35fr_0.65fr] gap-10 lg:gap-14 items-center">
              {/* 真实封面 + 播放入口 */}
              <motion.a
                href={item.source}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="group relative block w-full aspect-video overflow-hidden bg-mist"
              >
                <img
                  src={item.cover}
                  alt={`${item.name} 课程样片封面`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-ink/5 to-transparent" />
                <span className="absolute inset-0 grid place-items-center">
                  <span className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/95 shadow-lift grid place-items-center group-hover:scale-110 transition-transform">
                    <Play size={26} className="text-brand fill-brand ml-1" />
                  </span>
                </span>
                <span className="absolute bottom-4 left-5 inline-flex items-center gap-1.5 text-white text-[13px] tracking-wide">
                  <Film size={14} /> 点击封面播放课程样片
                </span>
              </motion.a>

              {/* 观看与咨询 */}
              <div className="lg:border-l lg:border-line lg:pl-10">
                <div className="eyebrow-mono">Sample Video</div>
                <h2 className="mt-3 text-[20px] md:text-[22px] font-semibold text-ink leading-snug">
                  观看课程样片
                </h2>
                <p className="mt-3 text-[15px] leading-8 text-muted">
                  本页为良辰文化官网课程样片详情页。课程样片视频由课程方平台托管，点击下方按钮将在新窗口打开原视频页面播放。
                </p>

                <div className="mt-7 flex flex-col gap-3">
                  <a
                    href={item.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg text-[15px] font-medium text-white"
                  >
                    <Play size={16} className="fill-white" /> 播放课程样片
                    <ExternalLink size={15} className="opacity-75" />
                  </a>
                  <button
                    type="button"
                    onClick={openContact}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-line text-[15px] text-ink hover:text-brand hover:border-brand/40 transition-colors"
                  >
                    <Phone size={16} /> 咨询更多课程样片
                  </button>
                </div>

                <div className="mt-8 pt-6 border-t border-line flex flex-wrap gap-x-8 gap-y-3 text-[13px] text-muted">
                  <div>
                    <div className="text-ink font-medium">{item.groupLabel.split(" · ")[0]}</div>
                    <div className="mt-1">课程类别</div>
                  </div>
                  <div>
                    <div className="font-mono text-ink font-medium">{item.slug.toUpperCase()}</div>
                    <div className="mt-1">样片编号</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 同类推荐：文字列表行，不做方块卡 */}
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
                  <ArrowUpRight size={18} className="text-muted group-hover:text-brand shrink-0 transition-colors" />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 微信咨询条 */}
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
