import { motion, useScroll, useSpring } from "framer-motion"
import { Phone, ArrowUp } from "lucide-react"
import { useEffect, useState } from "react"
import { useTilt } from "./hooks/useTilt"
import ContactDialog, { openContact } from "./components/ContactDialog"
import VideoPlayerModal from "./components/VideoPlayerModal"
import Nav from "./components/Nav"
import Hero from "./components/Hero"
import Company from "./components/Company"
import Gallery from "./components/Gallery"
import Statement from "./components/Statement"
import NumberWall from "./components/NumberWall"
import Overview from "./components/Overview"
import ServiceCategories from "./components/ServiceCategories"
import Contents from "./components/Contents"
import ProductionFlow from "./components/ProductionFlow"
import Timeline from "./components/Timeline"
import Service from "./components/Service"
import Simulation from "./components/Simulation"
import Guarantee from "./components/Guarantee"
import Cases from "./components/Cases"
import CourseCases from "./components/CourseCases"
import CTA from "./components/CTA"
import Contact from "./components/Contact"
import Footer from "./components/Footer"
import FormsPage from "./components/FormsPage"
import CasePage from "./components/CasePage"

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] bg-brand origin-left z-[60]"
    />
  )
}

function FloatingActions() {
  const [showTop, setShowTop] = useState(false)
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <div className="fixed bottom-6 right-5 md:bottom-8 md:right-8 z-50 flex flex-col gap-3 items-end">
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="返回顶部"
        className={`w-11 h-11 rounded-full bg-white border border-line shadow-lift grid place-items-center text-ink-soft hover:text-brand transition-all duration-300 ${showTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none"}`}
      >
        <ArrowUp size={18} />
      </button>
      {/* 悬浮咨询仅手机端显示，且滚动后才出现（避免遮挡首屏数据条）；桌面/平板导航已有咨询按钮 */}
      <button
        onClick={openContact}
        aria-label="咨询热线"
        className={`sm:hidden h-11 px-4 rounded-full bg-brand text-white shadow-lift flex items-center gap-2 text-[14px] font-medium hover:bg-brand-deep transition-all duration-300 ${showTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none"}`}
      >
        <Phone size={16} />
        咨询热线
      </button>
    </div>
  )
}

type Route = { name: "home" } | { name: "forms" } | { name: "case"; slug: string }

const readRoute = (): Route => {
  const hash = window.location.hash
  if (hash === "#/forms") return { name: "forms" }
  const m = hash.match(/^#\/case\/([a-z0-9-]+)$/i)
  if (m) return { name: "case", slug: m[1].toLowerCase() }
  return { name: "home" }
}

export default function App() {
  useTilt()
  const [route, setRoute] = useState<Route>(readRoute)

  useEffect(() => {
    const onHash = () => setRoute(readRoute())
    window.addEventListener("hashchange", onHash)
    return () => window.removeEventListener("hashchange", onHash)
  }, [])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [route])

  if (route.name === "forms") {
    return (
      <div className="relative min-h-screen bg-white text-ink font-sans">
        <ScrollProgress />
        <FormsPage />
        <ContactDialog />
        <VideoPlayerModal />
      </div>
    )
  }

  if (route.name === "case") {
    return (
      <div className="relative min-h-screen bg-white text-ink font-sans">
        <ScrollProgress />
        <CasePage slug={route.slug} />
        <ContactDialog />
        <VideoPlayerModal />
      </div>
    )
  }

  return (
    <div className="relative min-h-screen bg-white text-ink font-sans">
      <ScrollProgress />
      <Nav />

      <main className="relative">
        <Hero />
        <Company />
        <Gallery />
        <Statement />
        <NumberWall />
        <Overview />
        <ServiceCategories />
        <Contents />
        <ProductionFlow />
        <Timeline />
        <Service />
        <Simulation />
        <Guarantee />
        <Cases />
        <CourseCases />
        <CTA />
        <Contact />
      </main>

      <Footer />
      <FloatingActions />
      <ContactDialog />
      <VideoPlayerModal />
    </div>
  )
}
