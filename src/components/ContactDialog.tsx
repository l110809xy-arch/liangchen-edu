import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Phone, Mail, MapPin, User, Check, Copy } from "lucide-react"
import { siteConfig } from "@/config/site"
import { Mark } from "./Nav"

const { contact, brand } = siteConfig

/** 在任意组件中调用：打开联系弹窗 */
export function openContact() {
  window.dispatchEvent(new Event("open-contact"))
}

/** 复制到剪贴板，带降级方案 */
async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    /* 继续走降级 */
  }
  try {
    const ta = document.createElement("textarea")
    ta.value = text
    ta.style.position = "fixed"
    ta.style.opacity = "0"
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand("copy")
    document.body.removeChild(ta)
    return ok
  } catch {
    return false
  }
}

function CopyRow({ icon: Icon, label, value, tel }: { icon: typeof Phone; label: string; value: string; tel?: boolean }) {
  const [copied, setCopied] = useState(false)
  const [failed, setFailed] = useState(false)

  const handleCopy = async () => {
    const ok = await copyText(value)
    if (ok) {
      setCopied(true)
      setFailed(false)
      window.setTimeout(() => setCopied(false), 2000)
    } else {
      setFailed(true)
      window.setTimeout(() => setFailed(false), 3000)
    }
  }

  return (
    <div className="flex items-center gap-3 py-3 border-b border-line last:border-0">
      <div className="w-9 h-9 rounded-lg bg-brand-tint grid place-items-center text-brand shrink-0">
        <Icon size={16} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-[11px] text-muted">{label}</div>
        <div className="text-[14px] text-ink truncate mt-0.5">{value}</div>
        {(copied || failed) && (
          <div className={`text-[11px] mt-1 ${failed ? "text-red-600" : "text-green-700"}`}>
            {copied ? "已复制到剪贴板" : `复制失败，请手动复制：${value}`}
          </div>
        )}
      </div>
      <button
        onClick={handleCopy}
        aria-label={`复制${label}`}
        className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-line text-[12px] text-ink-soft hover:text-brand hover:border-brand transition-colors"
      >
        {copied ? <Check size={13} /> : <Copy size={13} />}
        {copied ? "已复制" : "复制"}
      </button>
      {tel && (
        <a
          href={`tel:${value}`}
          aria-label={`拨打${value}`}
          className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-brand text-white text-[12px] hover:bg-brand-deep transition-colors"
        >
          <Phone size={13} />
          拨打
        </a>
      )}
    </div>
  )
}

export default function ContactDialog() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const show = () => setOpen(true)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    window.addEventListener("open-contact", show)
    window.addEventListener("keydown", onKey)
    return () => {
      window.removeEventListener("open-contact", show)
      window.removeEventListener("keydown", onKey)
    }
  }, [])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-ink/50 backdrop-blur-sm"
          onClick={() => setOpen(false)}
          role="presentation"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="联系方式"
            className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-lift"
          >
            {/* 头部 */}
            <div className="flex items-start justify-between p-6 pb-5 border-b border-line">
              <div className="flex items-center gap-3">
                <Mark size={36} />
                <div>
                  <div className="text-[15px] font-semibold text-ink">联系我们</div>
                  <div className="text-[11px] text-muted mt-0.5">{brand.company}</div>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="关闭"
                className="p-1.5 rounded-md text-muted hover:text-ink hover:bg-mist transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* 内容 */}
            <div className="px-6 py-2">
              <CopyRow icon={User} label="联系人" value={contact.person} />
              {contact.phones.map((p) => (
                <CopyRow key={p} icon={Phone} label="咨询电话" value={p} tel />
              ))}
              {contact.emails.map((e) => (
                <CopyRow key={e} icon={Mail} label="电子邮箱" value={e} />
              ))}
              <div className="flex items-start gap-3 py-4">
                <div className="w-9 h-9 rounded-lg bg-brand-tint grid place-items-center text-brand shrink-0">
                  <MapPin size={16} />
                </div>
                <div>
                  <div className="text-[11px] text-muted">办公地址</div>
                  <div className="text-[13px] text-ink leading-7 mt-0.5">{contact.address}</div>
                  {contact.branches.map((b) => (
                    <div key={b} className="text-[12px] text-muted leading-6">{b}</div>
                  ))}
                </div>
              </div>
            </div>

            {/* 底部 */}
            <div className="px-6 pb-6 pt-2">
              <button
                onClick={() => setOpen(false)}
                className="w-full py-2.5 rounded-lg bg-mist text-[13px] text-ink-soft hover:text-brand hover:bg-brand-tint transition-colors"
              >
                关闭
              </button>
              <div className="source-note text-center mt-3">信息来源：建设方案 P.1、P.86</div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
