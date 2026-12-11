import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PROJECTS } from '../data/portfolioData'
import './Projects.css'

gsap.registerPlugin(ScrollTrigger)

export default function Projects() {
  const sectionRef = useRef(null)
  const previewRef = useRef(null)
  const [activeImage, setActiveImage] = useState(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.projects__heading', { y: 44, opacity: 0 }, {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.projects__heading',
          start: 'top 86%',
        },
      })

      gsap.fromTo('.project-row', { y: 34, opacity: 0 }, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.projects__list',
          start: 'top 84%',
        },
      })

      gsap.fromTo('.project-row__rule', { scaleX: 0 }, {
        scaleX: 1,
        transformOrigin: 'left center',
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.projects__list',
          start: 'top 84%',
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  // Smooth GSAP floating preview on desktop hover
  useEffect(() => {
    const el = previewRef.current
    const section = sectionRef.current
    if (!el || !section) return

    const xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3.out' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' })

    const handleMove = (e) => {
      const rect = section.getBoundingClientRect()
      xTo(e.clientX - rect.left + 28)
      yTo(e.clientY - rect.top - 90)
    }

    section.addEventListener('mousemove', handleMove)
    return () => section.removeEventListener('mousemove', handleMove)
  }, [])

  return (
    <section
      id="projects"
      ref={sectionRef}
      data-nav-theme="light"
      className="projects"
    >
      {/* Floating cursor-tracked preview (desktop only) */}
      <div
        ref={previewRef}
        className={`projects__floating-preview ${activeImage ? 'is-visible' : ''}`}
        aria-hidden="true"
      >
        {activeImage && <img src={activeImage} alt="" />}
      </div>

      <div className="layout-grid projects__top">
        <div className="projects__label">
          <div className="section-marker">
            <span className="section-marker__sq" aria-hidden="true" />
            <span className="text-small">Projects</span>
          </div>
        </div>

        <div className="projects__heading-wrap">
          <h2 className="projects__heading text-large">Selected work.</h2>
        </div>
      </div>

      <div className="layout-grid">
        <div
          className="projects__list hover-group"
          onMouseLeave={() => setActiveImage(null)}
        >
          {PROJECTS.map((project) => (
            <article
              key={project.index}
              className="project-row"
              onMouseEnter={() => setActiveImage(project.image)}
            >
              <div className="project-row__rule" />
              <div className="project-row__grid hover-item">
                <div className="project-row__meta">
                  <span className="text-mono project-row__index">
                    {project.index}
                  </span>
                  <span className="text-mono project-row__year">
                    {project.year}
                  </span>
                </div>

                <div className="project-row__main">
                  <h3 className="project-row__title text-medium">
                    {project.title}
                  </h3>
                  <p className="project-row__stack text-mono">
                    {project.stack}
                  </p>
                </div>

                <div className="project-row__desc">
                  <p className="text-xs">{project.summary}</p>
                </div>

                <div className="project-row__links">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-row__link text-xs-bold"
                    >
                      Live ↗
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-row__link text-xs-bold"
                    >
                      Code ↗
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
          <div className="project-row__bottom-rule" />
        </div>
      </div>
    </section>
  )
}
