import { useEffect, useRef, useState } from "react"
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion"
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react"
import SectionTitle from "./SectionTitle"

/** 公司实景照片。图片文件位于 public/gallery/ */
/** 排序：把最能体现专业制作能力的场景放在前面成为视觉主角，办公环境类置后 */
const photos = [
  { src: "/gallery/6b6815c135150de49a7d3a6f612cde15.jpg", title: "课程拍摄现场", desc: "多机位实景录制", span: "col-span-2 row-span-1 lg:col-span-2 lg:row-span-2" },
  { src: "/gallery/959c674343e7b0ab2bb299528c4691c2.jpg", title: "专业演播室", desc: "提词器 / 灯光 / 录制", span: "col-span-2 row-span-1 lg:col-span-2" },
  { src: "/gallery/3c7331eed7db36964df907f57249d06f.jpg", title: "后期制作中心", desc: "视频剪辑与包装", span: "col-span-1 row-span-1" },
  { src: "/gallery/e98f2beb31a9aa7139e9549ae0354a0c.jpg", title: "前台接待区", desc: "郑州总部", span: "col-span-1 row-span-1" },
  { src: "/gallery/0b7149d623b4df22c05038a68fe81c7d.jpg", title: "技术部办公区", desc: "内容制作团队", span: "col-span-1 row-span-1" },
  { src: "/gallery/e392166d6b0fe3f3760ab8db383e5767.jpg", title: "开放办公区", desc: "一体化协同办公", span: "col-span-1 row-span-1" },
  { src: "/gallery/9192c407a893482dd90158c33bf0d888.jpg", title: "会议室", desc: "项目沟通与评审", span: "col-span-1 row-span-1" },
  { src: "/gallery/a1d246d3811deeccd3650100c7261f87.jpg", title: "化妆更衣间", desc: "出镜形象准备", span: "col-span-2 row-span-1 lg:col-span-2" },
]

/** 单张图片：入场轻微旋转 + 持续单向放大循环 + 视差 + hover 遮罩滑入 */
function GalleryCard({
  p,
  i,
  onOpen,
}: {
  p: (typeof photos)[number]
  i: number
  onOpen: () => void
}) {
  const ref = useRef<HTMLButtonElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  // 视差：图片在卡片内轻微上下位移
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"])

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={onOpen}
      initial={{ opacity: 0, y: 30, rotate: i % 2 === 0 ? -1.5 : 1.5, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.7, delay: (i % 4) * 0.07, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative overflow-hidden rounded-xl bg-mist focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${p.span}`}
      aria-label={`查看大图：${p.title}`}
    >
      {/* 视差 + 持续放大层：两张同图错开半周期交叉淡化，实现无缝推进感 */}
      <motion.div className="absolute inset-0" style={{ y }}>
        {/* 每张卡片用不同起始偏移，避免整排图片同步放大 */}
        <img
          src={p.src}
          alt={p.title}
          loading="lazy"
          className="kb-img kb-img-a"
          style={{ animationDelay: `-${(i * 3.7) % 22}s` }}
        />
        <img
          src={p.src}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="kb-img"
          style={{ animationDelay: `-${((i * 3.7 + 11) % 22)}s` }}
        />
      </motion.div>

      {/* 渐变遮罩：从底部滑入 */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/15 to-transparent opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-out" />

      {/* 标题：轻微上浮 */}
      <div className="absolute left-0 right-0 bottom-0 p-4 text-left translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out delay-75">
        <div className="text-white text-[13px] font-medium tracking-wide">{p.title}</div>
        <div className="text-white/75 text-[11px] mt-0.5">{p.desc}</div>
      </div>

      {/* 放大图标：旋转入场 */}
      <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 text-brand grid place-items-center opacity-0 -rotate-45 scale-75 group-hover:opacity-100 group-hover:rotate-0 group-hover:scale-100 transition-all duration-500 ease-out delay-100 shadow-sm">
        <ZoomIn size={16} />
      </div>

      {/* 细边框描边 */}
      <span className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-white/0 group-hover:ring-white/25 transition-all duration-500" />
    </motion.button>
  )
}

export default function Gallery() {
  const [active, setActive] = useState<number | null>(null)
  const touchX = useRef<number | null>(null)

  const go = (dir: number) =>
    setActive((i) => (i === null ? null : (i + dir + photos.length) % photos.length))

  useEffect(() => {
    if (active === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null)
      else if (e.key === "ArrowLeft") go(-1)
      else if (e.key === "ArrowRight") go(1)
    }
    document.addEventListener("keydown", onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = prev
    }
  }, [active])

  return (
    <section id="gallery" className="relative py-16 md:py-24 bg-white">
      <div className="section-shell">
        <SectionTitle
          en="Our Studio"
          title={<>走进<span className="text-brand">良辰</span></>}
          desc="真实的工作环境与制作设施，是每一份交付品质的基础。点击图片查看大图。"
        />

        <div className="grid grid-cols-2 lg:grid-cols-4 auto-rows-[150px] sm:auto-rows-[180px] lg:auto-rows-[190px] gap-3">
          {photos.map((p, i) => (
            <GalleryCard key={p.src} p={p} i={i} onOpen={() => setActive(i)} />
          ))}
        </div>
        <div className="source-note mt-4">图片来源：公司提供实景照片</div>
      </div>

      {/* 大图浏览 */}
      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[80] flex flex-col bg-ink/95 backdrop-blur-sm"
            onClick={() => setActive(null)}
            role="presentation"
          >
            <div className="flex items-center justify-between px-5 sm:px-8 py-4 text-white">
              <div>
                <div className="text-[14px] font-medium">{photos[active].title}</div>
                <div className="text-[11px] text-white/60 mt-0.5">{photos[active].desc}</div>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-[12px] text-white/70 tabular">{active + 1} / {photos.length}</span>
                <button
                  onClick={() => setActive(null)}
                  aria-label="关闭大图"
                  className="p-1.5 rounded-md text-white/80 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <X size={24} />
                </button>
              </div>
            </div>

            <div
              className="relative flex-1 min-h-0 flex items-center justify-center px-4 sm:px-16 pb-4"
              onClick={(e) => e.stopPropagation()}
              onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
              onTouchEnd={(e) => {
                if (touchX.current === null) return
                const dx = e.changedTouches[0].clientX - touchX.current
                if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
                touchX.current = null
              }}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={photos[active].src}
                  src={photos[active].src}
                  alt={photos[active].title}
                  initial={{ opacity: 0, scale: 1.04, x: 20 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.98, x: -20 }}
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                />
              </AnimatePresence>
              <button
                onClick={() => go(-1)}
                aria-label="上一张"
                className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white grid place-items-center transition-colors hover:scale-110"
              >
                <ChevronLeft size={22} />
              </button>
              <button
                onClick={() => go(1)}
                aria-label="下一张"
                className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white grid place-items-center transition-colors hover:scale-110"
              >
                <ChevronRight size={22} />
              </button>
            </div>

            <div className="flex justify-center gap-2 px-4 pb-6 overflow-x-auto">
              {photos.map((p, i) => (
                <button
                  key={p.src}
                  onClick={() => setActive(i)}
                  aria-label={`查看第 ${i + 1} 张：${p.title}`}
                  className={`shrink-0 w-14 h-10 rounded-md overflow-hidden border-2 transition-all ${
                    i === active ? "border-white opacity-100 scale-110" : "border-transparent opacity-50 hover:opacity-90"
                  }`}
                >
                  <img src={p.src} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
