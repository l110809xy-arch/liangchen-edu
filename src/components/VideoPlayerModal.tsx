import { useCallback, useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Film, Play, RefreshCw, X } from "lucide-react"
import { getVideos } from "@/config/videos"
import { fetchFreshVideoUrls } from "@/lib/videoUrl"

type OpenDetail = { slug: string; index?: number; base?: string }

export function openVideo(slug: string, index = 0) {
  window.dispatchEvent(new CustomEvent<OpenDetail>("lc:open-video", { detail: { slug, index } }))
}

export function openVideoByBase(slug: string, base: string) {
  window.dispatchEvent(new CustomEvent<OpenDetail>("lc:open-video", { detail: { slug, base } }))
}

export default function VideoPlayerModal() {
  const [detail, setDetail] = useState<OpenDetail | null>(null)
  const [index, setIndex] = useState(0)
  const [fresh, setFresh] = useState<Record<string, string>>({})
  const [error, setError] = useState(false)
  const [retrying, setRetrying] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const onOpen = (e: Event) => {
      const d = (e as CustomEvent<OpenDetail>).detail
      const list = getVideos(d.slug)
      if (!list.length) return
      const idx = d.base ? Math.max(0, list.findIndex((v) => v.base === d.base)) : (d.index ?? 0)
      setDetail(d)
      setIndex(idx)
      setError(false)
      setFresh({})
      document.body.style.overflow = "hidden"
    }
    window.addEventListener("lc:open-video", onOpen)
    return () => window.removeEventListener("lc:open-video", onOpen)
  }, [])

  const close = useCallback(() => {
    setDetail(null)
    setError(false)
    document.body.style.overflow = ""
    videoRef.current?.pause()
  }, [])

  useEffect(() => {
    if (!detail) return
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close() }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [detail, close])

  const list = detail ? getVideos(detail.slug) : []
  const current = list[index]
  const shortLink = current?.shortLink

  // 打开时先用已解析签名立即播放，同时后台刷新最新签名
  useEffect(() => {
    if (!shortLink) return
    let alive = true
    fetchFreshVideoUrls(shortLink).then((map) => {
      if (alive && Object.keys(map).length) setFresh(map)
    })
    return () => { alive = false }
  }, [shortLink])

  const retry = async () => {
    if (!shortLink) return
    setRetrying(true)
    const map = await fetchFreshVideoUrls(shortLink)
    setFresh((prev) => ({ ...prev, ...map }))
    setError(false)
    setRetrying(false)
    setTimeout(() => videoRef.current?.play().catch(() => {}), 80)
  }

  const select = (i: number) => {
    setIndex(i)
    setError(false)
    setTimeout(() => videoRef.current?.play().catch(() => {}), 80)
  }

  const src = current ? (fresh[current.base] || current.url) : ""

  return (
    <AnimatePresence>
      {detail && current && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] bg-ink/80 backdrop-blur-sm flex items-center justify-center p-3 md:p-6"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label={`${current.caseName} 视频播放`}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl max-h-[92vh] bg-white overflow-hidden flex flex-col shadow-2xl"
          >
            {/* 顶栏 */}
            <div className="flex items-center justify-between gap-4 px-5 md:px-7 py-4 border-b border-line">
              <div className="min-w-0">
                <div className="eyebrow-mono flex items-center gap-1.5">
                  <Film size={12} /> {current.groupLabel}
                </div>
                <h3 className="mt-1 text-[16px] md:text-[19px] font-semibold text-ink truncate">
                  {current.caseName}
                </h3>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="关闭播放器"
                className="w-9 h-9 grid place-items-center text-muted hover:text-brand hover:bg-mist transition-colors shrink-0"
              >
                <X size={20} />
              </button>
            </div>

            {/* 视频播放器：不跳转，原地播放 */}
            <div className="bg-black relative w-full aspect-video shrink-0">
              <video
                key={src}
                ref={videoRef}
                src={src}
                poster={current.cover}
                controls
                autoPlay
                playsInline
                preload="metadata"
                onError={() => setError(true)}
                className="w-full h-full object-contain"
              />
              {error && (
                <div className="absolute inset-0 bg-black/80 text-white flex flex-col items-center justify-center gap-3 px-6 text-center">
                  <div className="text-[15px]">播放地址暂时失效，正在重新获取…</div>
                  <button
                    type="button"
                    onClick={retry}
                    disabled={retrying}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-brand text-white text-[14px] rounded-lg hover:bg-brand-deep transition-colors"
                  >
                    <RefreshCw size={15} className={retrying ? "animate-spin" : ""} />
                    {retrying ? "获取中" : "重新获取播放地址"}
                  </button>
                </div>
              )}
            </div>

            {/* 当前视频标题 + 本组全部视频 */}
            <div className="overflow-y-auto flex-1 px-5 md:px-7 py-4">
              <div className="flex flex-wrap items-center gap-2 text-[14px] text-ink font-medium">
                <span className="font-mono text-brand text-[12px]">
                  {String(index + 1).padStart(2, "0")} / {String(list.length).padStart(2, "0")}
                </span>
                <span>{current.title}</span>
              </div>

              {list.length > 1 && (
                <>
                  <div className="mt-4 pt-3 border-t border-line text-[12px] text-muted">
                    本制作形式共 {list.length} 个视频，点击即可切换播放
                  </div>
                  <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {list.map((v, i) => (
                      <button
                        key={`${v.slug}-${i}`}
                        type="button"
                        onClick={() => select(i)}
                        className={`flex items-center gap-2.5 text-left px-3 py-2 text-[13px] border transition-colors ${
                          i === index
                            ? "border-brand/40 bg-brand-tint text-brand font-medium"
                            : "border-transparent bg-mist/50 text-ink-soft hover:bg-brand-tint/50 hover:text-brand"
                        }`}
                      >
                        <span className="font-mono text-[11px] opacity-70 shrink-0">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <Play size={11} className={i === index ? "fill-brand shrink-0" : "shrink-0 opacity-50"} />
                        <span className="truncate">{v.title}</span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
