import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { JOURNEY } from '../data/portfolioData'
import './Journey.css'

gsap.registerPlugin(ScrollTrigger)

export default function Journey() {
  const sectionRef = useRef(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.journey__heading',
        { y: 42, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.journey__heading', start: 'top 86%' },
        }
      )

      // Timeline line fills as you scroll through the entries
      gsap.fromTo(
        '.journey__line-fill',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.journey__list',
            start: 'top 55%',
            end: 'bottom 55%',
            scrub: true,
          },
        }
      )

      // Track which entry is in focus
      gsap.utils.toArray('.journey__item').forEach((item, i) => {
        ScrollTrigger.create({
          trigger: item,
          start: 'top 55%',
          end: 'bottom 55%',
          onToggle: (self) => self.isActive && setActive(i),
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  // Animate the big sticky number whenever the active entry changes
  useEffect(() => {
    gsap.fromTo(
      '.journey__big-inner',
      { yPercent: 60, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }
    )
  }, [active])

  const current = JOURNEY[active]

  return (
    <section
      id="journey"
      ref={sectionRef}
      data-nav-theme="dark"
      className="journey"
    >
      <div className="layout-grid journey__layout">
        {/* Sticky left column */}
        <aside className="journey__aside">
          <div className="journey__sticky">
            <div className="section-marker">
              <span className="section-marker__sq" aria-hidden="true" />
              <span className="text-small">Journey</span>
            </div>

            <h2 className="journey__heading text-large">
              Experience, research &amp; education.
            </h2>

            <div className="journey__big" aria-hidden="true">
              <div className="journey__big-inner" key={active}>
                <span className="journey__big-num">
                  {String(active + 1).padStart(2, '0')}
                </span>
                <span className="journey__big-period text-mono">
                  {current.period}
                </span>
              </div>
            </div>
          </div>
        </aside>

        {/* Timeline */}
        <div className="journey__list">
          <div className="journey__line" aria-hidden="true">
            <div className="journey__line-fill" />
          </div>

          {JOURNEY.map((entry, idx) => (
            <article
              className={`journey__item ${idx === active ? 'is-active' : ''}`}
              key={idx}
            >
              <span className="journey__dot" aria-hidden="true" />
              <span className="text-mono journey__date">{entry.period}</span>
              <h3 className="text-medium journey__role">{entry.role}</h3>
              <p className="text-small journey__org">
                {entry.org}
                <span className="journey__loc"> · {entry.location}</span>
              </p>
              <p className="text-xs journey__detail">{entry.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
