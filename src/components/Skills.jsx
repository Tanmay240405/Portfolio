import { useEffect, useRef, useState } from 'react'
import './Skills.css'

const SKILLS_DATA = [
  { name: 'HTML', x: 200, y: 120 },
  { name: 'CSS', x: 350, y: 180 },
  { name: 'Javascript', x: 150, y: 300 },
  { name: 'React', x: 300, y: 420 },
  { name: 'Node js', x: 450, y: 100 },
  { name: 'Express js', x: 700, y: 150 },
  { name: 'MongoDB', x: 850, y: 250 },
  { name: 'Python', x: 800, y: 100 },
  { name: 'Figma', x: 600, y: 450 },
  { name: 'Swift', x: 850, y: 420 },
  { name: 'Xcode', x: 450, y: 480 },
  { name: 'C', x: 750, y: 350 },
  { name: 'C++', x: 150, y: 450 }
]

const V_WIDTH = 1000
const V_HEIGHT = 562.5
const BALL_RADIUS = 12
const SPOT_RADIUS = 30 // collision radius

export default function Skills() {
  const fieldRef = useRef(null)
  const reqRef = useRef(null)
  const [ball, setBall] = useState({ x: V_WIDTH / 2, y: V_HEIGHT / 2, vx: 0, vy: 0, angle: 0, isGoal: false })
  const [drag, setDrag] = useState({ isDragging: false, startX: 0, startY: 0, curX: 0, curY: 0 })
  const [revealed, setRevealed] = useState(new Set())

  // Physics loop
  useEffect(() => {
    let lastTime = performance.now()
    const loop = (time) => {
      const dt = (time - lastTime) / 16 // ~1 for 60fps
      lastTime = time

      setBall(prev => {
        if (drag.isDragging) return prev
        if (Math.abs(prev.vx) < 0.1 && Math.abs(prev.vy) < 0.1 && prev.isGoal === false) return prev

        const friction = 0.98
        let nextVx = prev.vx * Math.pow(friction, dt)
        let nextVy = prev.vy * Math.pow(friction, dt)

        let nextX = prev.x + nextVx * dt
        let nextY = prev.y + nextVy * dt

        const speed = Math.sqrt(nextVx * nextVx + nextVy * nextVy)
        let nextAngle = prev.angle || 0
        if (speed > 0.1) {
          // Add a simple rotation based on horizontal speed or general movement
          // Using nextVx makes it spin the "correct" way when moving left/right
          nextAngle += nextVx * dt * 0.5
        }

        let isGoal = prev.isGoal;

        // Bounce walls & Goal Detection
        if (nextX < BALL_RADIUS) {
          if (nextY >= V_HEIGHT * 0.4 && nextY <= V_HEIGHT * 0.6) {
            isGoal = true;
          } else {
            nextX = BALL_RADIUS; nextVx = -nextVx * 0.8;
          }
        } else if (nextX > V_WIDTH - BALL_RADIUS) {
          if (nextY >= V_HEIGHT * 0.4 && nextY <= V_HEIGHT * 0.6) {
            isGoal = true;
          } else {
            nextX = V_WIDTH - BALL_RADIUS; nextVx = -nextVx * 0.8;
          }
        }

        if (nextY < BALL_RADIUS) {
          nextY = BALL_RADIUS; nextVy = -nextVy * 0.8;
        } else if (nextY > V_HEIGHT - BALL_RADIUS) {
          nextY = V_HEIGHT - BALL_RADIUS; nextVy = -nextVy * 0.8;
        }

        return { x: nextX, y: nextY, vx: nextVx, vy: nextVy, angle: nextAngle, isGoal }
      })
      reqRef.current = requestAnimationFrame(loop)
    }
    reqRef.current = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(reqRef.current)
  }, [drag.isDragging])

  // Collision logic & Goal trigger
  useEffect(() => {
    if (ball.isGoal) {
      setRevealed(new Set(SKILLS_DATA.map(s => s.name)))
      return
    }

    if (drag.isDragging) return
    SKILLS_DATA.forEach(spot => {
      if (revealed.has(spot.name)) return
      const dx = ball.x - spot.x
      const dy = ball.y - spot.y
      const dist = Math.sqrt(dx * dx + dy * dy)
      if (dist < BALL_RADIUS + SPOT_RADIUS) {
        setRevealed(prev => {
          const next = new Set(prev)
          next.add(spot.name)
          return next
        })
      }
    })
  }, [ball, drag.isDragging, revealed])

  // Mouse/Touch events
  const getVirtualCoords = (clientX, clientY) => {
    if (!fieldRef.current) return { x: 0, y: 0 }
    const rect = fieldRef.current.getBoundingClientRect()
    if (rect.width === 0) return { x: 0, y: 0 }
    const x = ((clientX - rect.left) / rect.width) * V_WIDTH
    const y = ((clientY - rect.top) / rect.height) * V_HEIGHT
    return { x, y }
  }

  const handlePointerDown = (e) => {
    e.preventDefault()
    e.target.setPointerCapture(e.pointerId)
    const { x, y } = getVirtualCoords(e.clientX, e.clientY)
    setDrag({ isDragging: true, startX: x, startY: y, curX: x, curY: y })
    setBall(prev => ({ ...prev, vx: 0, vy: 0 })) // stop ball
  }

  const handlePointerMove = (e) => {
    if (!drag.isDragging) return
    const { x, y } = getVirtualCoords(e.clientX, e.clientY)
    setDrag(prev => ({ ...prev, curX: x, curY: y }))
  }

  const handlePointerUp = (e) => {
    if (!drag.isDragging) return
    e.target.releasePointerCapture(e.pointerId)
    const dx = drag.startX - drag.curX
    const dy = drag.startY - drag.curY
    const power = 0.2 // slingshot power multiplier
    setDrag({ isDragging: false, startX: 0, startY: 0, curX: 0, curY: 0 })
    setBall(prev => ({ ...prev, vx: dx * power, vy: dy * power }))
  }

  // Calculate indicator
  let indicatorStyle = { display: 'none' }
  if (drag.isDragging) {
    const dx = drag.curX - drag.startX
    const dy = drag.curY - drag.startY
    const dist = Math.sqrt(dx * dx + dy * dy)
    const angle = Math.atan2(dy, dx) * (180 / Math.PI)
    if (dist > 0) {
      indicatorStyle = {
        display: 'block',
        left: `${(ball.x / V_WIDTH) * 100}%`,
        top: `${(ball.y / V_HEIGHT) * 100}%`,
        width: `${(dist / V_WIDTH) * 100}%`,
        transform: `translate(0, -50%) rotate(${angle}deg)`
      }
    }
  }

  return (
    <section className="skills section" id="skills">
      <div className="orb orb-amber skills__orb" />
      <div className="container skills__container">
        <div className="skills__header">
          <h2 className="section-title">
            My <span>Skills</span>
          </h2>
          <p className="section-subtitle" style={{ marginTop: '1rem' }}>
            Drag and slingshot the ball around the pitch to reveal my tech stack.
          </p>
        </div>

        <div className="football-field-wrapper">
          <div className="football-field" ref={fieldRef}>
            {/* Field Graphics */}
            <div className="field-center-line" />
            <div className="field-center-circle" />
            <div className="field-center-dot" />

            {/* Left Side Elements */}
            <div className="penalty-box-left" />
            <div className="goal-box-left" />
            <div className="penalty-arc-left" />
            <div className="penalty-dot-left" />
            <div className="goal-post-left" />

            {/* Right Side Elements */}
            <div className="penalty-box-right" />
            <div className="goal-box-right" />
            <div className="penalty-arc-right" />
            <div className="penalty-dot-right" />
            <div className="goal-post-right" />

            {/* Corner Arcs */}
            <div className="corner-tl" />
            <div className="corner-tr" />
            <div className="corner-bl" />
            <div className="corner-br" />

            {/* Spots */}
            {SKILLS_DATA.map(spot => {
              const isRevealed = revealed.has(spot.name)
              return (
                <div
                  key={spot.name}
                  className={`skill-spot ${isRevealed ? 'revealed' : ''}`}
                  style={{
                    left: `${(spot.x / V_WIDTH) * 100}%`,
                    top: `${(spot.y / V_HEIGHT) * 100}%`
                  }}
                >
                  {isRevealed && spot.name}
                </div>
              )
            })}

            {/* Drag Indicator */}
            <div className="drag-indicator" style={indicatorStyle} />

            {/* Ball */}
            <div
              className="football-ball"
              style={{
                left: `${(ball.x / V_WIDTH) * 100}%`,
                top: `${(ball.y / V_HEIGHT) * 100}%`,
                transform: `translate(-50%, -50%) rotate(${ball.angle}deg)`,
                opacity: ball.isGoal ? 0 : 1,
                transition: ball.isGoal ? 'opacity 0.3s ease' : 'none',
                pointerEvents: ball.isGoal ? 'none' : 'auto'
              }}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
