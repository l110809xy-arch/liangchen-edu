import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { siteConfig } from "@/config/site"

const { brand } = siteConfig

/** 编辑感滚动标语带：关键词缓慢横向流动 */
function Marquee() {
  const items = [...brand.motto, "数字化资源", "资源库建设", "精品在线课程", "课程顾问服务"]
  const track = [...items, ...items] // 两份无缝拼接
  return (
    <div className="relative overflow-hidden border-y border-line bg-white py-4" aria-label="服务关键词">
      <div className="marquee-track flex w-max gap-10 whitespace-nowrap">
        {track.map((t, i) => (
          <span key={i} className="flex items-center gap-10 text-[12px] tracking-[0.2em] text-ink-soft">
            <span className="font-sans">{t}</span>
            <span className="serif-en text-brand text-base leading-none">✦</span>
          </span>
        ))}
      </div>
      {/* 两侧渐隐遮罩 */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent" />
    </div>
  )
}

/** 全宽编辑感叙事区：真实大图 + 深色渐变 + 衬线大字 + 视差 */
export default function Statement() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const bgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"])
  const textY = useTransform(scrollYProgress, [0, 1], [16, -16])
  const opacity = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [0.6, 1, 1, 0.7])

  return (
    <div>
      <Marquee />
      <div ref={ref} className="relative h-[380px] sm:h-[460px] lg:h-[540px] overflow-hidden bg-ink">
        {/* 视差背景 + 持续单向放大循环（两张同图错开半周期交叉淡化） */}
        <motion.div className="absolute inset-0" style={{ y: bgY }}>
          <img
            src="/gallery/959c674343e7b0ab2bb299528c4691c2.jpg"
            alt="专业演播室"
            loading="lazy"
            className="kb-img kb-img-a"
          />
          <img
            src="/gallery/959c674343e7b0ab2bb299528c4691c2.jpg"
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="kb-img"
            style={{ animationDelay: "-11s" }}
          />
        </motion.div>
        {/* 深色渐变遮罩 */}
        <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/60 to-ink/30" />
        <div className="absolute inset-0 bg-ink/10" />

        {/* 文案 */}
        <motion.div
          style={{ y: textY, opacity }}
          className="relative h-full section-shell flex flex-col justify-center"
        >
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 mb-5"
            >
              <span className="w-8 h-0.5 bg-white/80 rounded-full" />
              <span className="font-mono text-[10px] tracking-[0.22em] text-white/70 uppercase">Our Commitment</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.75, delay: 0.1 }}
              className="serif-display text-white leading-[1.35] text-[clamp(1.6rem,3.6vw,2.7rem)]"
            >
              让每一份教学资源，
              <br />
              都经得起<span className="text-white/60">课堂的检验</span>。
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-5 text-[13px] leading-8 text-white/75 max-w-lg"
            >
              从课程规划到成品交付，以专业化、精准化服务助力教学质量稳步提升，树立学校的品牌形象。
            </motion.p>
            <motion.a
              href="#contact"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-7 inline-flex items-center gap-2 px-6 py-3 rounded-md bg-white text-ink text-[13px] font-medium hover:bg-white/90 transition-colors w-fit"
            >
              与我们合作 <span aria-hidden>→</span>
            </motion.a>
          </div>
        </motion.div>

        <div className="source-note absolute bottom-4 right-5 text-white/40">图片来源：公司演播室实景</div>
      </div>
    </div>
  )
}
