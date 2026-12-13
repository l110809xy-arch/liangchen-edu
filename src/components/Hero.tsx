import { useEffect, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { ArrowRight, PlayCircle } from "lucide-react"
import { siteConfig } from "@/config/site"
import { Mark } from "./Nav"
import CountUp from "./CountUp"

const { brand } = siteConfig

/* 满屏首屏轮播：全部为公司真实工作场景 */
const slides = [
  { src: "/gallery/6b6815c135150de49a7d3a6f612cde15.jpg", label: "课程多机位实景拍摄" },
  { src: "/gallery/959c674343e7b0ab2bb299528c4691c2.jpg", label: "专业演播室 · 提词与灯光" },
  { src: "/gallery/3c7331eed7db36964df907f57249d06f.jpg", label: "后期制作 · 剪辑与包装" },
  { src: "/gallery/e98f2beb31a9aa7139e9549ae0354a0c.jpg", label: "郑州总部 · 前台接待" },
]

const floatIn = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
}

export default function Hero() {
  const [active, setActive] = useState(0)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion) return
    const id = window.setInterval(() => setActive((i) => (i + 1) % slides.length), 5200)
    return () => window.clearInterval(id)
  }, [reduceMotion])

  return (
    <section id="top" className="relative min-h-[100svh] flex flex-col overflow-hidden bg-ink">
      {/* ===== 满屏真实大图轮播 ===== */}
      <div className="absolute inset-0" aria-hidden="true">
        <AnimatePresence initial={false}>
          <motion.div
            key={active}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 1.2, ease: "easeInOut" }}
          >
            <img src={slides[active].src} alt="" className="kb-img kb-img-a" />
          </motion.div>
        </AnimatePresence>
        {/* 深色遮罩：左侧更重保证白字可读，右侧透出真实画面 */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0c1523]/95 via-[#0c1523]/70 to-[#0c1523]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c1523]/80 via-transparent to-[#0c1523]/30" />
      </div>

      {/* ===== 主内容：自适应居中，顶部为导航留白 ===== */}
      <div className="section-shell relative z-10 w-full flex-1 flex flex-col justify-center pt-24 md:pt-20 pb-4">
        <motion.div initial="hidden" animate="show" transition={{ staggerChildren: 0.12 }}>
          <motion.div variants={floatIn} className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/25 bg-white/10 backdrop-blur-sm text-white/90 text-[11px] font-medium mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-white" />
            教育数字化综合服务商
          </motion.div>

          <motion.div variants={floatIn} className="flex items-center gap-3 mb-5">
            <Mark size={42} light />
            <div className="text-[13px] font-medium text-white/90 tracking-wide">{brand.company}</div>
          </motion.div>

          <motion.h1 variants={floatIn} className="serif-display text-white leading-[1.2] text-[clamp(2.2rem,5.4vw,4.2rem)] max-w-[16ch]">
            以专业服务<br /><span className="text-[#8fc0f0]">助力教学质量提升</span>
          </motion.h1>

          <motion.p variants={floatIn} className="mt-6 text-[13px] md:text-[14px] leading-7 text-white/75 max-w-[560px]">
            {brand.slogan}。集高等教育综合服务方案于一体，为高等教育、职业教育领域提供数字化资源、资源库建设、精品在线课程制作等一站式服务。
          </motion.p>

          <motion.div variants={floatIn} className="mt-7 flex flex-wrap items-center gap-3">
            <a href="#contents" className="btn-primary">
              了解我们的服务 <ArrowRight size={15} />
            </a>
            <a href="#cases" className="inline-flex items-center justify-center gap-2 px-[26px] py-[13px] rounded-md border border-white/40 bg-white/10 backdrop-blur-sm text-white text-[13px] font-medium hover:bg-white/20 transition-colors">
              <PlayCircle size={15} /> 查看项目案例
            </a>
          </motion.div>

          <motion.div variants={floatIn} className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 text-[12px] text-white/70">
            {brand.motto.map((m) => (
              <span key={m} className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-[#8fc0f0]" />
                {m}
              </span>
            ))}
          </motion.div>

          {/* 轮播指示器：放在主内容流内，避免绝对定位错位 */}
          <motion.div variants={floatIn} className="mt-8 flex items-center gap-3">
            <div className="flex gap-1.5">
              {slides.map((s, i) => (
                <button
                  key={s.src}
                  onClick={() => setActive(i)}
                  aria-label={`查看场景：${s.label}`}
                  aria-current={i === active}
                  className={`h-[3px] rounded-full transition-all duration-500 ${i === active ? "w-8 bg-white" : "w-4 bg-white/40 hover:bg-white/70"}`}
                />
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.span
                key={active}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.35 }}
                className="text-[11px] text-white/70 tracking-wide"
              >
                {slides[active].label}
              </motion.span>
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>

      {/* ===== 信任数据磨砂玻璃浮层（正常文档流，稳固不遮挡） ===== */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="section-shell relative z-10 w-full pb-6 md:pb-8"
      >
        <div className="relative grid grid-cols-2 md:grid-cols-4 border border-white/15 rounded-xl bg-white/10 backdrop-blur-md overflow-hidden">
          {[
            { n: "148", u: "万元", l: "项目总投资", s: "P.3" },
            { n: "24", u: "门", l: "精品课程建设", s: "P.3" },
            { n: "10", u: "个", l: "专业资源库", s: "P.3" },
            { n: "", u: "", text: "上百所", l: "服务高等院校", s: "P.66" },
          ].map((d, i) => (
            <div key={d.l} className={`px-5 py-4 md:py-5 ${i !== 3 ? "md:border-r border-white/15" : ""} ${i % 2 === 0 ? "border-r border-white/15 md:border-r" : ""} ${i < 2 ? "border-b md:border-b-0 border-white/15" : ""}`}>
              <div className="flex items-baseline gap-1">
                {d.text ? (
                  <span className="serif-en text-2xl md:text-3xl font-semibold text-white">{d.text}</span>
                ) : (
                  <>
                    <CountUp value={d.n} className="serif-en text-2xl md:text-3xl font-semibold text-white" delay={i * 90} />
                    <span className="text-[12px] text-white/70">{d.u}</span>
                  </>
                )}
              </div>
              <div className="text-[11px] md:text-[12px] text-white/80 mt-1">{d.l}</div>
              <div className="mt-1 text-[9px] text-white/45 font-mono tracking-wide">建设方案 {d.s}</div>
            </div>
          ))}
          {/* 60+ 角标：融入数据条右上角 */}
          <div className="hidden lg:flex absolute top-1/2 -translate-y-1/2 right-5 items-center gap-2">
            <div className="serif-en text-2xl font-semibold text-[#8fc0f0] leading-none"><CountUp value="60+" suffixClassName="text-lg" /></div>
            <div className="text-[10px] text-white/65 leading-tight">参与制作<br />省级在线课程</div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
