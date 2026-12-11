import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PROFILE } from '../data/portfolioData'
import './Contact.css'

gsap.registerPlugin(ScrollTrigger)

export default function Contact({ onScrollTop }) {
  const sectionRef = useRef(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.contact__reveal', { y: 42, opacity: 0 }, {
        y: 0,
        opacity: 1,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const copyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <footer
      id="contact"
      ref={sectionRef}
      data-nav-theme="light"
      className="contact"
    >
      <div className="layout-grid contact__main">
        <div className="contact__label contact__reveal">
          <div className="section-marker">
            <span className="section-marker__sq" aria-hidden="true" />
            <span className="text-small">Contact</span>
          </div>
        </div>

        <div className="contact__content">
          <h2 className="contact__title text-large contact__reveal">
            Let&apos;s build something worth shipping.
          </h2>

          <div className="contact__email-row contact__reveal">
            <a
              href={`mailto:${PROFILE.email}`}
              className="contact__email text-medium"
            >
              {PROFILE.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="contact__copy text-mono"
            >
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>

          <div className="contact__actions contact__reveal">
            <a href={`mailto:${PROFILE.email}`} className="main-btn">
              <span className="main-btn__icon" aria-hidden="true" />
              <span className="main-btn__clip">
                <span className="main-btn__from">Send an email</span>
                <span className="main-btn__to" aria-hidden="true">
                  Send an email
                </span>
              </span>
            </a>

            <a
              href={PROFILE.resumeUrl}
              download="Tanmay_Saxena_Resume.pdf"
              className="contact__secondary-link text-small"
            >
              Download Resume ↗
            </a>
          </div>
        </div>
      </div>

      <div className="layout-grid">
        <div className="contact__rule" />
      </div>

      <div className="layout-grid contact__bar">
        <div className="contact__copyright text-xs">
          {PROFILE.brand} © 2026
        </div>

        <div className="contact__socials hover-group text-xs-bold">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover-item"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover-item"
          >
            LinkedIn
          </a>
          <a href={`mailto:${PROFILE.email}`} className="hover-item">
            Email
          </a>
        </div>

        <div className="contact__top-wrap">
          <button
            type="button"
            className="back-to-top text-xs-bold"
            onClick={onScrollTop}
          >
            <span className="back-to-top__clip">
              <span className="back-to-top__from">Back to top ↑</span>
              <span className="back-to-top__to" aria-hidden="true">
                Back to top ↑
              </span>
            </span>
          </button>
        </div>
      </div>
    </footer>
  )
}
