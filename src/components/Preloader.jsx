import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import './Preloader.css'

const DOMAIN = 'tanmaysaxena.me'

export default function Preloader({ onComplete }) {
  const rootRef = useRef(null)
  const pillRef = useRef(null)
  const markRef = useRef(null)
  const typeWrapRef = useRef(null)
  const onCompleteRef = useRef(onComplete)

  useEffect(() => {
    onCompleteRef.current = onComplete
  }, [onComplete])

  const [typed, setTyped] = useState('')
  const [showCursor, setShowCursor] = useState(false)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const pill = pillRef.current
      const mark = markRef.current
      const typeWrap = typeWrapRef.current
      const counter = { chars: 0 }

      const tl = gsap.timeline({
        onComplete: () => {
          onCompleteRef.current?.()
        },
      })

      // 1. Compact t. pill appears on all-black screen
      tl.fromTo(
        pill,
        { scale: 0.72, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.45,
          delay: 0.12,
          ease: 'power3.out',
        }
      )
        // 2. Box expands live with each typed character of tanmaysaxena.me
        .set(typeWrap, { display: 'flex' })
        .call(() => setShowCursor(true))
        .to(
          counter,
          {
            chars: DOMAIN.length,
            duration: 0.9,
            ease: 'power1.inOut',
            onUpdate: () => {
              setTyped(DOMAIN.slice(0, Math.round(counter.chars)))
            },
          },
          '+=0.18'
        )
        // Brief hold
        .to({}, { duration: 0.4 })
        // 3. Box shrinks live as characters disappear one by one
        .to(counter, {
          chars: 0,
          duration: 0.65,
          ease: 'power1.inOut',
          onUpdate: () => {
            setTyped(DOMAIN.slice(0, Math.round(counter.chars)))
          },
        })
        .call(() => setShowCursor(false))
        .set(typeWrap, { display: 'none' })
        // 4. Lock current pixel width, fade mark, and smoothly expand pill to full viewport
        .call(() => {
          gsap.set(pill, { width: pill.offsetWidth })
        })
        .to(
          mark,
          { opacity: 0, scale: 0.85, duration: 0.24, ease: 'power2.in' },
          '+=0.18'
        )
        .to(
          pill,
          {
            width: '100vw',
            height: '100dvh',
            borderRadius: 0,
            paddingInline: 0,
            duration: 0.9,
            ease: 'expo.inOut',
          },
          '-=0.12'
        )
    }, rootRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={rootRef} className="preloader" aria-hidden="true">
      <div ref={pillRef} className="preloader__pill">
        <div className="preloader__inner">
          <div ref={markRef} className="preloader__mark">
            <svg viewBox="0 0 64 64" fill="none" className="preloader__svg">
              <path
                d="M25.5 14H33V22H40.5V28.2H33V40.8C33 43.2 34.2 44.3 36.8 44.3C38.1 44.3 39.3 44.1 40.5 43.8V50C38.9 50.5 37 50.8 34.9 50.8C28.7 50.8 25.5 47.7 25.5 41.4V28.2H20V22H25.5V14Z"
                fill="#11110F"
              />
              <rect x="43" y="41" width="8.5" height="8.5" rx="2" fill="#FFD83D" />
            </svg>
          </div>

          <div ref={typeWrapRef} className="preloader__type">
            {typed && <span className="preloader__text">{typed}</span>}
            {showCursor && <span className="preloader__cursor" />}
          </div>
        </div>
      </div>
    </div>
  )
}
