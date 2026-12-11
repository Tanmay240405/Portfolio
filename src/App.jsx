import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Journey from './components/Journey'
import Contact from './components/Contact'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const lenisRef = useRef(null)
  const [navDark, setNavDark] = useState(false)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    lenisRef.current = lenis

    // Sync Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update)

    const raf = (time) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    // Adaptive navbar color based on section behind header
    const darkSections = gsap.utils.toArray('[data-nav-theme="dark"]')
    const triggers = darkSections.map((section) =>
      ScrollTrigger.create({
        trigger: section,
        start: 'top 64px',
        end: 'bottom 64px',
        onEnter: () => setNavDark(true),
        onEnterBack: () => setNavDark(true),
        onLeave: () => setNavDark(false),
        onLeaveBack: () => setNavDark(false),
      })
    )

    // Recalculate trigger positions once images/fonts finish loading
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    document.fonts?.ready.then(refresh)

    return () => {
      window.removeEventListener('load', refresh)
      triggers.forEach((t) => t.kill())
      gsap.ticker.remove(raf)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  const scrollToTarget = (target) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { duration: 1.25 })
    } else if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: 'smooth' })
    } else {
      document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="site-root">
      <Navbar isDark={navDark} onNavigate={scrollToTarget} />
      <main>
        <Hero />
        <Skills />
        <Projects />
        <Journey />
      </main>
      <Contact onScrollTop={() => scrollToTarget(0)} />
    </div>
  )
}
