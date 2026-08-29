import Lanyard from './Lanyard'
import './About.css'

const generateBadgeImage = () => {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="400" height="600">
      <defs>
        <linearGradient id="cardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#fbbf24" />
          <stop offset="100%" stop-color="#d97706" />
        </linearGradient>
      </defs>
      <!-- Shield shape roughly -->
      <path d="M50 20 L350 20 L380 150 L200 580 L20 150 Z" fill="url(#cardGrad)" stroke="#fcd34d" stroke-width="4"/>
      
      <text x="100" y="120" font-family="sans-serif" font-size="72" font-weight="900" fill="#111" text-anchor="middle">99</text>
      <text x="100" y="160" font-family="sans-serif" font-size="24" font-weight="800" fill="#111" text-anchor="middle">FS</text>
      
      <text x="200" y="300" font-family="sans-serif" font-size="46" font-weight="900" fill="#111" text-anchor="middle" text-transform="uppercase">Tanmay</text>
      <rect x="80" y="320" width="240" height="2" fill="#111" opacity="0.3"/>
      
      <text x="140" y="380" font-family="sans-serif" font-size="28" font-weight="800" fill="#111" text-anchor="end">91</text>
      <text x="150" y="380" font-family="sans-serif" font-size="22" font-weight="600" fill="#333" text-anchor="start">BUILD</text>
      
      <text x="300" y="380" font-family="sans-serif" font-size="28" font-weight="800" fill="#111" text-anchor="end">94</text>
      <text x="310" y="380" font-family="sans-serif" font-size="22" font-weight="600" fill="#333" text-anchor="start">SHIP</text>
      
      <text x="140" y="440" font-family="sans-serif" font-size="28" font-weight="800" fill="#111" text-anchor="end">88</text>
      <text x="150" y="440" font-family="sans-serif" font-size="22" font-weight="600" fill="#333" text-anchor="start">CODE</text>
      
      <text x="300" y="440" font-family="sans-serif" font-size="28" font-weight="800" fill="#111" text-anchor="end">82</text>
      <text x="310" y="440" font-family="sans-serif" font-size="22" font-weight="600" fill="#333" text-anchor="start">TEAM</text>
      
      <text x="140" y="500" font-family="sans-serif" font-size="28" font-weight="800" fill="#111" text-anchor="end">90</text>
      <text x="150" y="500" font-family="sans-serif" font-size="22" font-weight="600" fill="#333" text-anchor="start">CREATE</text>
      
      <text x="300" y="500" font-family="sans-serif" font-size="28" font-weight="800" fill="#111" text-anchor="end">96</text>
      <text x="310" y="500" font-family="sans-serif" font-size="22" font-weight="600" fill="#333" text-anchor="start">LEARN</text>
    </svg>
  `;
  return `data:image/svg+xml;base64,${btoa(svg)}`;
};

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
                position={[0, 0, 18]} /* Move camera slightly back so it appears smaller */
                gravity={[0, -20, 0]}
                frontImage={generateBadgeImage()}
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
