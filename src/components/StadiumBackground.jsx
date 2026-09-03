/* eslint-disable react/no-unknown-property */
import { Suspense, useRef, useEffect, useState, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useGLTF, Environment } from '@react-three/drei'
import * as THREE from 'three'
import './StadiumBackground.css'

/* ── Camera keyframes for each scroll zone ── */
const KEYFRAMES = [
  // Hero (0%) – top-down aerial view, stadium fills the frame
  {
    pos: [0, 150, 100],
    target: [0, 0, 0],
  },
  // About (25%) – descend closer, slightly angled
  {
    pos: [40, 80, 60],
    target: [0, 0, 0],
  },
  // Skills (50%) – lower angle, approaching the pitch
  {
    pos: [0, 40, 50],
    target: [0, 5, -10],
  },
  // Career (75%) – rotated sideline, field level
  {
    pos: [50, 15, 0],
    target: [-10, 10, 0],
  },
  // Projects/Footer (100%) – opposite side, looking back
  {
    pos: [-40, 20, -30],
    target: [20, 10, 20],
  },
]

function lerpVec3(a, b, t) {
  return [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    a[2] + (b[2] - a[2]) * t,
  ]
}

function getScrollT() {
  const scrollY = window.scrollY || 0
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight
  return maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0
}

/* ── Stadium Model ── */
function Stadium() {
  const { scene } = useGLTF('/etihad_stadium.glb')

  const cloned = useMemo(() => {
    const s = scene.clone(true)
    s.traverse((child) => {
      if (child.isMesh && child.material) {
        // Dim down materials so it feels like a background
        if (Array.isArray(child.material)) {
          child.material = child.material.map((m) => {
            const mc = m.clone()
            mc.emissiveIntensity = 0
            return mc
          })
        } else {
          child.material = child.material.clone()
          child.material.emissiveIntensity = 0
        }
      }
    })
    return s
  }, [scene])

  return <primitive object={cloned} />
}

/* ── Scroll‑driven camera controller ── */
function CameraRig() {
  const { camera } = useThree()
  const scrollT = useRef(0)
  const currentPos = useRef(new THREE.Vector3(...KEYFRAMES[0].pos))
  const currentTarget = useRef(new THREE.Vector3(...KEYFRAMES[0].target))

  useEffect(() => {
    const onScroll = () => {
      scrollT.current = getScrollT()
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useFrame(() => {
    const t = scrollT.current
    const totalSegments = KEYFRAMES.length - 1
    const rawIdx = t * totalSegments
    const idx = Math.min(Math.floor(rawIdx), totalSegments - 1)
    const segT = rawIdx - idx

    // Smooth easing
    const eased = segT * segT * (3 - 2 * segT) // smoothstep

    const posArr = lerpVec3(KEYFRAMES[idx].pos, KEYFRAMES[idx + 1].pos, eased)
    const tgtArr = lerpVec3(KEYFRAMES[idx].target, KEYFRAMES[idx + 1].target, eased)

    // Smooth lerp towards target for buttery movement
    currentPos.current.lerp(new THREE.Vector3(...posArr), 0.05)
    currentTarget.current.lerp(new THREE.Vector3(...tgtArr), 0.05)

    camera.position.copy(currentPos.current)
    camera.lookAt(currentTarget.current)
  })

  return null
}

/* ── Loading indicator ── */
function LoadingScreen() {
  return (
    <div className="stadium-loading">
      <div className="stadium-loading__spinner" />
      <p className="stadium-loading__text">Looking Boring??<br /> Hold on a second...</p>
    </div>
  )
}

/* ── Main Export ── */
export default function StadiumBackground() {
  const [loaded, setLoaded] = useState(false)

  return (
    <div className="stadium-bg">
      {!loaded && <LoadingScreen />}
      <Canvas
        camera={{ fov: 50, near: 0.1, far: 2000, position: KEYFRAMES[0].pos }}
        dpr={[1, 1.5]}
        gl={{ alpha: false, antialias: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          gl.setClearColor(new THREE.Color('#050505'))
          gl.toneMapping = THREE.ACESFilmicToneMapping
          gl.toneMappingExposure = 0.6
          setLoaded(true)
        }}
      >
        <ambientLight intensity={0.3} />
        <directionalLight position={[100, 150, 50]} intensity={0.4} />
        <directionalLight position={[-80, 100, -40]} intensity={0.2} />

        <fog attach="fog" args={['#050505', 80, 300]} />

        <Suspense fallback={null}>
          <Stadium />
          <Environment preset="night" />
        </Suspense>

        <CameraRig />
      </Canvas>
    </div>
  )
}
