import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Phone, Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { openContact } from "./ContactDialog"

const links = [
  { label: "关于我们", href: "#company" },
  { label: "公司实景", href: "#gallery" },
  { label: "服务分类", href: "#services" },
  { label: "内容制作", href: "#production" },
  { label: "服务内容", href: "#contents" },
  { label: "服务流程", href: "#process" },
  { label: "服务保障", href: "#promise" },
  { label: "项目案例", href: "#cases" },
  { label: "课程样片", href: "#courses" },
  { label: "联系我们", href: "#contact" },
]

/** 品牌标识：良辰集团真实 logo 图标（蓝色六边形 + 心形） */
export function Mark({ size = 34, light: _light = false }: { size?: number; light?: boolean }) {
  return (
    <img
      src="/logo/logo-icon.png"
      width={size}
      height={size}
      alt="良辰集团"
      className="object-contain shrink-0"
      style={{ width: size, height: size }}
      draggable={false}
    />
  )
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState("")

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const sections = links.map((l) => document.querySelector(l.href)).filter(Boolean)
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive("#" + e.target.id)),
      { rootMargin: "-30% 0px -60% 0px" }
    )
    sections.forEach((s) => obs.observe(s!))
    return () => obs.disconnect()
  }, [])

  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "bg-white/95 backdrop-blur-md border-b border-line shadow-sm" : "bg-transparent"
      )}
    >
      <nav className="section-shell flex items-center justify-between h-[72px]">
        <a href="#top" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <Mark size={36} light={!scrolled} />
          <div className="leading-tight">
            <div className={cn("text-[15px] font-semibold transition-colors", scrolled ? "text-ink" : "text-white")}>良辰集团</div>
            <div className={cn("text-[11px] tracking-[0.06em] transition-colors", scrolled ? "text-muted" : "text-white/60")}>创新教育技术 · 共享优质资源</div>
          </div>
        </a>

        <div className="hidden lg:flex items-center gap-4 xl:gap-5">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={cn(
                "text-[14px] transition-colors py-2 relative whitespace-nowrap",
                active === l.href
                  ? (scrolled ? "text-brand font-medium" : "text-white font-medium")
                  : (scrolled ? "text-ink-soft hover:text-brand" : "text-white/80 hover:text-white")
              )}
            >
              {l.label}
              {active === l.href && <span className={cn("absolute -bottom-0.5 left-0 right-0 h-0.5 rounded-full", scrolled ? "bg-brand" : "bg-white")} />}
            </a>
          ))}
        </div>

        <button onClick={openContact} className={cn(
          "hidden sm:inline-flex items-center gap-2 !py-[10px] !px-4 md:!px-5 rounded-md text-[14px] font-medium transition-colors",
          scrolled
            ? "bg-brand text-white hover:bg-brand-deep"
            : "border border-white/50 bg-white/10 backdrop-blur-sm text-white hover:bg-white/20"
        )}>
          <Phone size={14} />
          咨询热线
        </button>

        <button className={cn("lg:hidden p-2 transition-colors", scrolled ? "text-ink" : "text-white")} onClick={() => setOpen(!open)} aria-label="切换菜单">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden bg-white border-b border-line"
          >
            <div className="section-shell py-3 flex flex-col">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="py-3.5 text-sm text-ink-soft border-b border-line last:border-0"
                >
                  {l.label}
                </a>
              ))}
              <button onClick={openContact} className="mt-4 mb-2 inline-flex items-center justify-center gap-2 btn-primary">
                <Phone size={14} /> 咨询热线
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
