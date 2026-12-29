import { siteConfig } from "@/config/site"
import { Mark } from "./Nav"
import { openContact } from "./ContactDialog"

const { brand } = siteConfig

const groups = [
  { title: "关于我们", links: [{ l: "公司简介", h: "#company" }, { l: "服务分类", h: "#services" }, { l: "内容制作", h: "#production" }, { l: "服务流程", h: "#process" }] },
  { title: "服务保障", links: [{ l: "服务承诺", h: "#promise" }, { l: "虚拟仿真实训", h: "#simulation" }, { l: "项目案例", h: "#cases" }, { l: "课程样片", h: "#courses" }] },
  { title: "联系我们", links: [{ l: "咨询热线", h: "#contact", action: true }, { l: "电子邮箱", h: "#contact", action: true }, { l: "办公地址", h: "#contact" }] },
]

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="section-shell py-12 md:py-16">
        <div className="grid md:grid-cols-[1.3fr_2fr] gap-10">
          <div>
            <div className="flex items-center gap-2.5">
              <Mark size={38} />
              <div>
                <div className="text-[16px] font-semibold">{brand.company}</div>
                <div className="text-[11px] tracking-[0.12em] text-white/50 mt-0.5">{brand.companyEn}</div>
              </div>
            </div>
            <p className="mt-5 text-[14px] leading-7 text-white/60 max-w-sm">{brand.slogan}。以专业化、精准化服务，专注于教育信息化建设。</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
            {groups.map((g) => (
              <div key={g.title}>
                <div className="text-[14px] font-semibold mb-4">{g.title}</div>
                <div className="space-y-2.5">
                  {g.links.map((l) =>
                    "action" in l && l.action ? (
                      <button key={l.l} onClick={openContact} className="block text-[13px] text-white/60 hover:text-white transition-colors text-left">{l.l}</button>
                    ) : (
                      <a key={l.l} href={l.h} className="block text-[13px] text-white/60 hover:text-white transition-colors">{l.l}</a>
                    )
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="my-9 h-px bg-white/10" />
        <div className="flex flex-col sm:flex-row justify-between gap-3 text-[13px] text-white/40">
          <span>© 2024 {brand.company} 版权所有</span>
          <span>{brand.project} · {brand.school}</span>
        </div>
      </div>
    </footer>
  )
}
