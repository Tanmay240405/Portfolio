import { useEffect, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import cutout1 from '../assets/images/cutout-1.png'
import cutout2 from '../assets/images/cutout-2.png'
import cutout3 from '../assets/images/cutout-3.png'
import { PROFILE } from '../data/portfolioData'
import './Hero.css'

gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const heroRef = useRef(null)
  const centerRef = useRef(null)
  const leftRef = useRef(null)
  const rightRef = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Start with side portraits stacked upright in a straight center line (--fan: 0)
      gsap.set(heroRef.current, { '--fan': 0 })

      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })

      // 1. Wordmark reveals + all 3 overlapping images rise straight up from below the bottom edge
      tl.fromTo(
        '.hero__wordmark-inner',
        { yPercent: 112 },
        { yPercent: 0, duration: 1.05, delay: 0.08 }
      )
        .fromTo(
          '.hero__cutout-wrap',
          { y: '85vh' },
          {
            y: 0,
            duration: 1.05,
            ease: 'power4.out',
            clearProps: 'transform',
          },
          '-=0.85'
        )
        // 2. Side images fan outward and bend toward the corners
        .to(
          heroRef.current,
          {
            '--fan': 1,
            duration: 0.95,
            ease: 'expo.out',
          },
          '-=0.15'
        )
        .fromTo(
          '.hero__footer-item',
          { y: 22, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.08, ease: 'power3.out' },
          '-=0.7'
        )

      // Scroll-linked depth parallax on dedicated .hero__scroll-layer (never conflicts with entrance)
      gsap.to('.hero__wordmark', {
        yPercent: -18,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      gsap.to('.hero__scroll-layer--center', {
        y: -55,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      gsap.to('.hero__scroll-layer--left', {
        y: -95,
        rotation: -5,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      gsap.to('.hero__scroll-layer--right', {
        y: -30,
        rotation: 5,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, heroRef)

    return () => ctx.revert()
  }, [])

  // Smooth GSAP mouse parallax for the 3 transparent cutouts
  useEffect(() => {
    const el = heroRef.current
    if (!el || window.matchMedia('(pointer: coarse)').matches) return

    const cX = gsap.quickTo(centerRef.current, 'x', { duration: 0.7, ease: 'power3.out' })
    const cY = gsap.quickTo(centerRef.current, 'y', { duration: 0.7, ease: 'power3.out' })
    const lX = gsap.quickTo(leftRef.current, 'x', { duration: 0.85, ease: 'power3.out' })
    const lY = gsap.quickTo(leftRef.current, 'y', { duration: 0.85, ease: 'power3.out' })
    const rX = gsap.quickTo(rightRef.current, 'x', { duration: 0.85, ease: 'power3.out' })
    const rY = gsap.quickTo(rightRef.current, 'y', { duration: 0.85, ease: 'power3.out' })

    const onMove = (e) => {
      const rect = el.getBoundingClientRect()
      const nx = (e.clientX - rect.left) / rect.width - 0.5
      const ny = (e.clientY - rect.top) / rect.height - 0.5

      cX(nx * 22)
      cY(ny * 14)
      lX(nx * -34)
      lY(ny * -22)
      rX(nx * -26)
      rY(ny * 20)
    }

    const onLeave = () => {
      cX(0)
      cY(0)
      lX(0)
      lY(0)
      rX(0)
      rY(0)
    }

    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)
    return () => {
      el.removeEventListener('mousemove', onMove)
      el.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <section
      id="hero"
      ref={heroRef}
      data-nav-theme="light"
      className="hero"
    >
      {/* Massive editorial wordmark */}
      <h1 className="hero__wordmark text-display" aria-label={PROFILE.fullName}>
        <span className="hero__wordmark-clip">
          <span className="hero__wordmark-inner">{PROFILE.brand}</span>
        </span>
      </h1>

      {/* 3 BG-removed transparent cutouts anchored at bottom & overlapping closely */}
      <div className="hero__stage">
        <div className="hero__slot hero__slot--left">
          <div className="hero__fan hero__fan--left">
            <div className="hero__scroll-layer hero__scroll-layer--left">
              <div className="hero__cutout-wrap hero__cutout-wrap--left">
                <div ref={leftRef} className="hero__cutout-parallax">
                  <img
                    src={cutout1}
                    alt="Tanmay Saxena portrait left"
                    width={727}
                    height={1400}
                    className="hero__cutout hero__cutout--side"
                    draggable={false}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="hero__slot hero__slot--center">
          <div className="hero__scroll-layer hero__scroll-layer--center">
            <div className="hero__cutout-wrap hero__cutout-wrap--center">
              <div ref={centerRef} className="hero__cutout-parallax">
                <img
                  src={cutout2}
                  alt="Tanmay Saxena portrait center"
                  width={390}
                  height={1400}
                  className="hero__cutout hero__cutout--main"
                  fetchPriority="high"
                  draggable={false}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="hero__slot hero__slot--right">
          <div className="hero__fan hero__fan--right">
            <div className="hero__scroll-layer hero__scroll-layer--right">
              <div className="hero__cutout-wrap hero__cutout-wrap--right">
                <div ref={rightRef} className="hero__cutout-parallax">
                  <img
                    src={cutout3}
                    alt="Tanmay Saxena portrait right"
                    width={746}
                    height={1400}
                    className="hero__cutout hero__cutout--side"
                    draggable={false}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom editorial bar */}
      <div className="layout-grid hero__footer">
        <p className="hero__bio text-xs-bold hero__footer-item">
          {PROFILE.tagline}
        </p>

        <div className="hero__meta text-xs-bold hero__footer-item">
          <span>Based in {PROFILE.location}</span>
          <span className="hero__meta-sep" aria-hidden="true">
            |
          </span>
          <span>Scroll to explore ↓</span>
        </div>
      </div>
    </section>
  )
}
