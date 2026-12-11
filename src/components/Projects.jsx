import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PROJECTS } from '../data/portfolioData'
import './Projects.css'

gsap.registerPlugin(ScrollTrigger)

export default function Projects() {
  const sectionRef = useRef(null)
  const pinRef = useRef(null)
  const trackRef = useRef(null)
  const progressRef = useRef(null)
  const counterRef = useRef(null)

  useEffect(() => {
    const total = PROJECTS.length
    const mm = gsap.matchMedia()

    // Desktop: pinned horizontal scroll gallery
    mm.add('(min-width: 961px)', () => {
      const track = trackRef.current
      const getDistance = () => track.scrollWidth - window.innerWidth

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: pinRef.current,
          start: 'top top',
          end: () => `+=${getDistance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressRef.current) {
              progressRef.current.style.transform = `scaleX(${self.progress})`
            }
            if (counterRef.current) {
              const idx = Math.min(total, Math.floor(self.progress * total) + 1)
              counterRef.current.textContent = String(idx).padStart(2, '0')
            }
          },
        },
      })

      // Subtle inner-image parallax as each card travels across the screen
      gsap.utils.toArray('.project-card__media-inner').forEach((el) => {
        gsap.fromTo(
          el,
          { xPercent: -8 },
          {
            xPercent: 8,
            ease: 'none',
            scrollTrigger: {
              trigger: el.closest('.project-card'),
              containerAnimation: tween,
              start: 'left right',
              end: 'right left',
              scrub: true,
            },
          }
        )
      })
    })

    // Mobile: simple stacked reveal
    mm.add('(max-width: 960px)', () => {
      gsap.utils.toArray('.project-card').forEach((card) => {
        gsap.fromTo(
          card,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: { trigger: card, start: 'top 88%' },
          }
        )
      })
    })

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.projects__heading',
        { y: 44, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
        }
      )
    }, sectionRef)

    return () => {
      mm.revert()
      ctx.revert()
    }
  }, [])

  return (
    <section
      id="projects"
      ref={sectionRef}
      data-nav-theme="light"
      className="projects"
    >
      <div ref={pinRef} className="projects__pin">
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

          <div className="projects__counter text-mono">
            <span ref={counterRef}>01</span>
            <span className="projects__counter-total">
              {' '}/ {String(PROJECTS.length).padStart(2, '0')}
            </span>
          </div>
        </div>

        <div ref={trackRef} className="projects__track">
          {PROJECTS.map((project) => (
            <article key={project.index} className="project-card">
              <a
                href={project.live || project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="project-card__media"
                aria-label={`Open ${project.title}`}
              >
                {project.image ? (
                  <div className="project-card__media-inner">
                    <img src={project.image} alt={project.title} loading="lazy" />
                  </div>
                ) : (
                  <div className="project-card__media-inner project-card__placeholder">
                    <span className="project-card__placeholder-sq" />
                    <span className="project-card__placeholder-title">
                      {project.title}
                    </span>
                  </div>
                )}
                <span className="project-card__view text-xs-bold">View ↗</span>
              </a>

              <div className="project-card__meta text-mono">
                <span>{project.index}</span>
                <span>{project.year}</span>
              </div>

              <h3 className="project-card__title text-medium">{project.title}</h3>
              <p className="project-card__summary text-xs">{project.summary}</p>

              <div className="project-card__footer">
                <span className="project-card__stack text-mono">{project.stack}</span>
                <div className="project-card__links text-xs-bold">
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noopener noreferrer">
                      Live
                    </a>
                  )}
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      Code
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="layout-grid projects__progress-wrap">
          <div className="projects__progress">
            <div ref={progressRef} className="projects__progress-bar" />
          </div>
        </div>
      </div>
    </section>
  )
}
