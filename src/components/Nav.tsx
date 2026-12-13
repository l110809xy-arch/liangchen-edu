import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Phone, Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { openContact } from "./ContactDialog"

const links = [
  { label: "关于我们", href: "#company" },
  { label: "公司实景", href: "#gallery" },
  { label: "服务内容", href: "#contents" },
  { label: "服务流程", href: "#process" },
  { label: "服务保障", href: "#promise" },
  { label: "项目案例", href: "#cases" },
  { label: "联系我们", href: "#contact" },
]

/** 品牌标识 */
export function Mark({ size = 34, light = false }: { size?: number; light?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <rect x="5" y="5" width="30" height="30" rx="4" fill={light ? "#ffffff" : "#1f5a9e"} />
      <path d="M12 27V13l8 10 8-10v14" stroke={light ? "#1f5a9e" : "#ffffff"} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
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
            <div className={cn("text-[13px] font-semibold transition-colors", scrolled ? "text-ink" : "text-white")}>良辰文化</div>
            <div className={cn("text-[9px] tracking-[0.1em] transition-colors", scrolled ? "text-muted" : "text-white/60")}>LIANGCHEN EDU</div>
          </div>
        </a>

        <div className="hidden lg:flex items-center gap-7">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={cn(
                "text-[13px] transition-colors py-2 relative",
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

        <button onClick={openContact} className={cn("hidden md:inline-flex items-center gap-2 !py-[10px] !px-5 rounded-md text-[12px] font-medium transition-colors", scrolled ? "btn-primary" : "border border-white/50 bg-white/10 backdrop-blur-sm text-white hover:bg-white/20")}>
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
