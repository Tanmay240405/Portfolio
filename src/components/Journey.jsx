import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { JOURNEY } from '../data/portfolioData'
import './Journey.css'

gsap.registerPlugin(ScrollTrigger)

export default function Journey() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.journey__heading', { y: 42, opacity: 0 }, {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.journey__heading',
          start: 'top 86%',
        },
      })

      gsap.fromTo('.journey__item', { y: 36, opacity: 0 }, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.journey__list',
          start: 'top 82%',
        },
      })

      gsap.fromTo('.journey__rule', { scaleX: 0 }, {
        scaleX: 1,
        transformOrigin: 'left center',
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.journey__list',
          start: 'top 82%',
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="journey"
      ref={sectionRef}
      data-nav-theme="dark"
      className="journey"
    >
      <div className="layout-grid journey__top">
        <div className="journey__label">
          <div className="section-marker">
            <span className="section-marker__sq" aria-hidden="true" />
            <span className="text-small">Journey</span>
          </div>
        </div>
        <div className="journey__heading-wrap">
          <h2 className="journey__heading text-large">
            Experience, research &amp; education.
          </h2>
        </div>
      </div>

      <div className="layout-grid">
        <div className="journey__list">
          {JOURNEY.map((entry, idx) => (
            <article className="journey__item" key={idx}>
              <div className="journey__rule" />
              <div className="journey__grid">
                <div className="journey__period">
                  <span className="text-mono journey__date">{entry.period}</span>
                  <span className="text-xs journey__loc">{entry.location}</span>
                </div>

                <div className="journey__role-col">
                  <h3 className="text-medium journey__role">{entry.role}</h3>
                  <p className="text-small journey__org">{entry.org}</p>
                </div>

                <div className="journey__detail-col">
                  <p className="text-xs journey__detail">{entry.detail}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
