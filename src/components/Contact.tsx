import { motion } from "framer-motion"
import { Phone, Mail, MapPin, User, ArrowUpRight, ScanLine } from "lucide-react"
import { siteConfig } from "@/config/site"
import SectionTitle from "./SectionTitle"
import { Mark } from "./Nav"
import { openContact } from "./ContactDialog"

const { contact, brand } = siteConfig

const info = [
  { icon: User, label: "联系人", lines: [contact.person], action: false },
  { icon: Phone, label: "咨询电话", lines: contact.phones, action: true },
  { icon: Mail, label: "电子邮箱", lines: contact.emails, action: true },
]

export default function Contact() {
  return (
    <section id="contact" className="relative py-16 md:py-24 bg-white">
      <div className="section-shell">
        <SectionTitle
          en="Get in Touch"
          title={<>联系<span className="text-brand">我们</span></>}
          desc="如需获取完整建设方案或进一步沟通项目细节，欢迎与我们联系。"
        />

        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-6">
          {/* 品牌卡 */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-xl p-7 bg-brand text-white flex flex-col min-h-[220px]"
          >
            <div>
              <Mark size={44} />
              <div className="serif-display text-xl mt-5">{brand.company}</div>
              <div className="text-[13px] tracking-wide text-white/70 mt-1.5">{brand.companyEn}</div>
              <div className="text-[14px] text-white/80 mt-4">{brand.slogan}</div>
            </div>

            {/* 微信咨询二维码 — 摘自公司画册封底 */}
            <a
              href={contact.wechat.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 flex items-center gap-4 rounded-lg bg-white p-3.5 transition-transform duration-300 hover:-translate-y-0.5"
            >
              <img
                src={contact.wechat.qr}
                alt="良辰集团微信咨询二维码"
                className="w-[76px] h-[76px] shrink-0 rounded-md"
                loading="lazy"
              />
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-brand text-[15px] font-semibold">
                  <ScanLine size={15} /> 微信咨询
                </div>
                <div className="text-[13px] text-ink/70 mt-1 leading-relaxed">{contact.wechat.note}</div>
                <div className="text-[12px] text-brand mt-1.5 inline-flex items-center gap-1">
                  点击打开 <ArrowUpRight size={12} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </a>
          </motion.div>

          {/* 联系信息 */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="card rounded-xl p-6 md:p-7 bg-white"
          >
            <div className="grid sm:grid-cols-3 gap-6">
              {info.map((it) => (
                <div key={it.label}>
                  <div className="flex items-center gap-2 text-muted mb-3">
                    <it.icon size={15} />
                    <span className="text-[13px]">{it.label}</span>
                  </div>
                  {it.lines.map((v) =>
                    it.action ? (
                      <button key={v} onClick={openContact} className="block text-[15px] text-ink link-underline w-fit mb-1 text-left">{v}</button>
                    ) : (
                      <div key={v} className="text-[15px] text-ink mb-1">{v}</div>
                    )
                  )}
                </div>
              ))}
            </div>
            <div className="my-6 h-px bg-line" />
            <div className="flex items-start gap-2">
              <MapPin size={15} className="text-muted mt-0.5 shrink-0" />
              <div>
                <div className="text-[13px] text-muted mb-2">办公地址</div>
                <div className="text-[15px] text-ink leading-7">{contact.address}</div>
                {contact.branches.map((b) => (
                  <div key={b} className="text-[14px] text-muted leading-7">{b}</div>
                ))}
              </div>
            </div>
            <div className="source-note mt-5">信息来源：建设方案 P.1、P.86</div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
