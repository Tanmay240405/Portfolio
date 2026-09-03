import { useMemo } from 'react'
import Lanyard from './Lanyard'
import './About.css'

const generateBadgeImage = () => {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="400" height="600">
      <defs>
        <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#fde047" />
          <stop offset="30%" stop-color="#eab308" />
          <stop offset="70%" stop-color="#ca8a04" />
          <stop offset="100%" stop-color="#854d0e" />
        </linearGradient>
      </defs>

      <rect width="400" height="600" fill="#000000"/>

      <text x="200" y="190" font-family="sans-serif" font-size="120" font-weight="900" fill="url(#goldGrad)" text-anchor="middle">99</text>
      <text x="200" y="240" font-family="sans-serif" font-size="38" font-weight="800" fill="url(#goldGrad)" text-anchor="middle">ST</text>

      <text x="200" y="370" font-family="sans-serif" font-size="52" font-weight="900" fill="url(#goldGrad)" text-anchor="middle">TANMAY</text>
      
      <rect x="70" y="400" width="260" height="2" fill="url(#goldGrad)"/>

      <g fill="url(#goldGrad)" font-family="sans-serif">
        <text x="120" y="460" font-size="36" font-weight="900" text-anchor="end">91</text>
        <text x="135" y="460" font-size="28" font-weight="700" text-anchor="start">BLD</text>

        <text x="120" y="510" font-size="36" font-weight="900" text-anchor="end">88</text>
        <text x="135" y="510" font-size="28" font-weight="700" text-anchor="start">COD</text>

        <text x="120" y="560" font-size="36" font-weight="900" text-anchor="end">90</text>
        <text x="135" y="560" font-size="28" font-weight="700" text-anchor="start">CRE</text>

        <text x="290" y="460" font-size="36" font-weight="900" text-anchor="end">94</text>
        <text x="305" y="460" font-size="28" font-weight="700" text-anchor="start">SHP</text>

        <text x="290" y="510" font-size="36" font-weight="900" text-anchor="end">82</text>
        <text x="305" y="510" font-size="28" font-weight="700" text-anchor="start">TEM</text>

        <text x="290" y="560" font-size="36" font-weight="900" text-anchor="end">96</text>
        <text x="305" y="560" font-size="28" font-weight="700" text-anchor="start">LRN</text>
      </g>
    </svg>
  `;
  return `data:image/svg+xml;base64,${btoa(svg)}`;
};

const generateLanyardTexture = () => {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="1000" height="100">
      <rect width="1000" height="100" fill="#111111"/>
      <text x="166" y="70" font-family="monospace" font-size="60" font-weight="900" fill="#ffffff" text-anchor="middle">&lt;/&gt;</text>
      <text x="500" y="70" font-family="monospace" font-size="60" font-weight="900" fill="#ffffff" text-anchor="middle">&lt;/&gt;</text>
      <text x="833" y="70" font-family="monospace" font-size="60" font-weight="900" fill="#ffffff" text-anchor="middle">&lt;/&gt;</text>
    </svg>
  `;
  return `data:image/svg+xml;base64,${btoa(svg)}`;
};

const generateBackBadgeImage = () => {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="400" height="600">
      <rect width="400" height="600" fill="#004d98"/>
      <rect x="140" y="0" width="120" height="600" fill="#a50044"/>
      <text x="200" y="280" font-family="sans-serif" font-size="44" font-weight="900" fill="#edbb00" text-anchor="middle">MES QUE</text>
      <text x="200" y="340" font-family="sans-serif" font-size="44" font-weight="900" fill="#edbb00" text-anchor="middle">UN CLUB</text>
    </svg>
  `;
  return `data:image/svg+xml;base64,${btoa(svg)}`;
};

// Stable references so Lanyard never sees a new array/string on every render
const LANYARD_POSITION = [0, 0, 18];
const LANYARD_GRAVITY = [0, -20, 0];

function StatGauge({ label, value }) {
  const pathLength = Math.PI * 40;
  const offset = pathLength - (value / 100) * pathLength;

  let color = '#22c55e'; // green
  if (value < 90 && value >= 80) color = '#84cc16'; // lime
  if (value < 80 && value >= 70) color = '#eab308'; // yellow
  if (value < 70) color = '#ef4444'; // red

  return (
    <div className="stat-gauge-container">
      <span className="stat-gauge-label">{label}</span>
      <div className="stat-gauge-svg-wrap">
        <svg viewBox="0 0 100 60" className="stat-gauge-svg">
          {/* Background track */}
          <path d="M 10 50 A 40 40 0 0 1 90 50" fill="none" stroke="#334155" strokeWidth="8" strokeLinecap="butt" />
          {/* Progress track */}
          <path
            d="M 10 50 A 40 40 0 0 1 90 50"
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="butt"
            strokeDasharray={pathLength}
            strokeDashoffset={offset}
            style={{ transition: 'stroke-dashoffset 1s ease-out' }}
          />
          <text x="50" y="45" textAnchor="middle" fill={color} fontSize="26" fontWeight="800" fontFamily="sans-serif">
            {value}
          </text>
        </svg>
      </div>
    </div>
  )
}

export default function About() {
  // Generated once and cached for the life of this component instance,
  // instead of regenerating a new SVG data-URL on every render.
  const badgeImage = useMemo(() => generateBadgeImage(), []);
  const backBadgeImage = useMemo(() => generateBackBadgeImage(), []);
  const lanyardTexture = useMemo(() => generateLanyardTexture(), []);

  return (
    <section className="about section" id="about">
      <div className="orb orb-orange about__orb" />
      <div className="container about__container">
        <div className="about__header">
          <p className="section-label" style={{ justifyContent: 'center' }}>Player Profile</p>
          <h2 className="section-title">
            My <span>Profile</span>
          </h2>
        </div>

        <div className="about__layout">
          {/* Left Column - Card */}
          <div className="about__left">
            <div className="about__lanyard-wrapper">
              <Lanyard
                position={LANYARD_POSITION} /* Move camera slightly back so it appears smaller */
                gravity={LANYARD_GRAVITY}
                frontImage={badgeImage}
                backImage={backBadgeImage}
                lanyardImage={lanyardTexture}
                imageFit="cover"
              />
            </div>
          </div>

          {/* Right Column - Stats */}
          <div className="about__right">

            <div className="stat-gauges-grid">
              <StatGauge label="BUILD" value={91} />
              <StatGauge label="CODE" value={88} />
              <StatGauge label="CREATE" value={90} />
              <StatGauge label="SHIP" value={94} />
              <StatGauge label="TEAM" value={82} />
              <StatGauge label="LEARN" value={96} />
            </div>

            <div className="real-world-stats">
              <div className="rw-stat">
                <span className="rw-number">3+</span>
                <span className="rw-text">Full Stack Websites Live</span>
              </div>
              <div className="rw-stat">
                <span className="rw-number">1</span>
                <span className="rw-text">App available on App Store</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}