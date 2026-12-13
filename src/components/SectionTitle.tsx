import { motion } from "framer-motion"

const rise = {
  hidden: { opacity: 0, y: 18 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.09, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  }),
}

export default function SectionTitle({
  en,
  title,
  desc,
  align = "left",
}: {
  en: string
  title: React.ReactNode
  desc?: string
  align?: "left" | "center"
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      className={`mb-10 ${align === "center" ? "text-center" : ""}`}
    >
      <div className={`flex items-center gap-3 mb-3 ${align === "center" ? "justify-center" : ""}`}>
        <motion.span
          custom={0}
          variants={{
            hidden: { width: 0, opacity: 0 },
            show: { width: 28, opacity: 1, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
          }}
          className="h-0.5 bg-brand rounded-full"
        />
        <motion.span custom={1} variants={rise} className="eyebrow-mono">{en}</motion.span>
      </div>
      <motion.h2
        custom={2}
        variants={rise}
        className="serif-display text-[clamp(1.7rem,3.3vw,2.4rem)] text-ink leading-snug"
      >
        {title}
      </motion.h2>
      {desc && (
        <motion.p
          custom={3}
          variants={rise}
          className={`mt-3 text-[15px] leading-7 text-muted max-w-2xl ${align === "center" ? "mx-auto" : ""}`}
        >
          {desc}
        </motion.p>
      )}
    </motion.div>
  )
}
