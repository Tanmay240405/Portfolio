import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PROFILE, SKILLS_GROUPS } from '../data/portfolioData'
import './Skills.css'

gsap.registerPlugin(ScrollTrigger)

export default function Skills() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.skills__statement', { y: 44, opacity: 0 }, {
        y: 0,
        opacity: 1,
        duration: 0.95,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.skills__statement',
          start: 'top 86%',
        },
      })

      gsap.fromTo('.skills__rule', { scaleX: 0 }, {
        scaleX: 1,
        transformOrigin: 'left center',
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: {
          trigger: '.skills__list',
          start: 'top 85%',
        },
      })

      gsap.fromTo('.skills__row', { y: 32, opacity: 0 }, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.skills__list',
          start: 'top 82%',
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="skills"
      ref={sectionRef}
      data-nav-theme="dark"
      className="skills"
    >
      <div className="layout-grid">
        <div className="skills__intro">
          <h2 className="skills__statement text-medium">
            Engineering across the full stack — from native iOS and low-latency
            backends to applied GenAI systems. No fluff. Just clean, shipped
            software.
          </h2>
        </div>
      </div>

      <div className="layout-grid">
        <div className="skills__divider skills__rule" />
      </div>

      <div className="layout-grid skills__body">
        <div className="skills__aside">
          <div className="section-marker">
            <span className="section-marker__sq" aria-hidden="true" />
            <span className="text-small">Skills</span>
          </div>
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="skills__resume text-xs"
          >
            View Resume ↗
          </a>
        </div>

        <div className="skills__list">
          {SKILLS_GROUPS.map((group) => (
            <div className="skills__row" key={group.index}>
              <div className="skills__row-head">
                <span className="skills__index text-mono">{group.index}</span>
                <h3 className="skills__category text-small">{group.category}</h3>
              </div>

              <div className="skills__items hover-group">
                {group.items.map((skill, idx) => (
                  <span key={skill} className="skills__item hover-item text-medium">
                    {skill}
                    {idx < group.items.length - 1 && (
                      <span className="skills__sep" aria-hidden="true">
                        /
                      </span>
                    )}
                  </span>
                ))}
              </div>
              <div className="skills__row-rule skills__rule" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
