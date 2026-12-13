import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown, MonitorPlay, BookOpenText, ListChecks } from "lucide-react"
import { siteConfig } from "@/config/site"
import SectionTitle from "./SectionTitle"

const icons = [MonitorPlay, BookOpenText, ListChecks]

function Accordion({ item, index }: { item: (typeof siteConfig.contents)[number]; index: number }) {
  const [open, setOpen] = useState(false)
  const Icon = icons[index] || MonitorPlay
  return (
    <div className="card rounded-xl overflow-hidden bg-white mb-3">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left group"
        aria-expanded={open}
      >
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-brand-tint grid place-items-center text-brand shrink-0">
            <Icon size={19} />
          </div>
          <div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-[11px] text-brand">{item.no}</span>
              <span className="text-[15px] font-semibold text-ink group-hover:text-brand transition-colors">
                {item.name}
              </span>
            </div>
            <div className="text-[11px] text-muted mt-1">{item.summary}</div>
          </div>
        </div>
        <div className="flex items-center gap-4 shrink-0">
          <span className="hidden sm:inline text-[12px] text-brand bg-brand-tint px-3 py-1 rounded-full">{item.unit}</span>
          <ChevronDown size={18} className={`text-muted transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
        </div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 pt-2 border-t border-line space-y-3.5">
              {item.details.map((d) => (
                <div key={d.k} className="grid md:grid-cols-[110px_1fr] gap-2 md:gap-5">
                  <div className="text-[12px] font-medium text-brand pt-0.5">{d.k}</div>
                  <div className="text-[12px] leading-7 text-ink-soft">{d.v}</div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Contents() {
  return (
    <section id="contents" className="relative py-16 md:py-24 bg-mist">
      <div className="section-shell">
        <SectionTitle
          en="Our Services"
          title={<>服务<span className="text-brand">内容</span></>}
          desc="微课视频、教学课件、习题三类资源的建设要求。点击展开查看各项细则。"
        />
        <div className="max-w-4xl">
          {siteConfig.contents.map((item, i) => (
            <Accordion key={item.name} item={item} index={i} />
          ))}
          <div className="text-[11px] text-muted mt-3">
            细则摘录自建设方案 P.4–7。<span className="source-note">来源：建设方案</span>
          </div>
        </div>
      </div>
    </section>
  )
}
