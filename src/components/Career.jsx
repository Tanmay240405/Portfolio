import { useEffect, useRef, useState } from 'react';
import './Career.css';

// Added dynamic stats for each stage
const careerHighlights = [
  { 
    date: "Aug '23", 
    text: "Joined MIT- World Peace University",
    stats: { build: 40, code: 50, create: 45, ship: 30, team: 60, learn: 80 }
  },
  { 
    date: "Jan '25", 
    text: "Created my first full stack Football management site",
    stats: { build: 65, code: 70, create: 75, ship: 80, team: 65, learn: 85 }
  },
  { 
    date: "Jul '25", 
    text: "Got selected for iOS Student development program",
    stats: { build: 75, code: 80, create: 80, ship: 85, team: 70, learn: 90 }
  },
  { 
    date: "Apr '26", 
    text: "Internship in Infosys Mysore for iOS development",
    stats: { build: 85, code: 85, create: 85, ship: 90, team: 75, learn: 92 }
  },
  { 
    date: "Jul '25", 
    text: "Joined a startup Rad, working in it and delivered app on Play Store and App Store",
    stats: { build: 91, code: 88, create: 90, ship: 94, team: 82, learn: 96 }
  }
];

// Extracted from About.jsx to reuse the exact visual gauges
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
      <div className="stat-gauge-svg-wrap" style={{ position: 'relative' }}>
        <svg viewBox="0 0 100 60" className="stat-gauge-svg">
          <path d="M 10 50 A 40 40 0 0 1 90 50" fill="none" stroke="#334155" strokeWidth="8" strokeLinecap="butt" />
          <path 
            d="M 10 50 A 40 40 0 0 1 90 50" 
            fill="none" 
            stroke={color} 
            strokeWidth="8" 
            strokeLinecap="butt" 
            strokeDasharray={pathLength}
            strokeDashoffset={offset}
            style={{ transition: 'stroke-dashoffset 1s cubic-bezier(0.4, 0, 0.2, 1), stroke 1s ease-out' }}
          />
          <text x="50" y="45" textAnchor="middle" fill={color} fontSize="26" fontWeight="800" fontFamily="sans-serif" style={{ transition: 'fill 1s ease-out' }}>
            {value}
          </text>
        </svg>
      </div>
    </div>
  )
}

const Career = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const sectionRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        
        const totalScrollableDistance = rect.height - windowHeight;
        
        let progress = 0;
        if (totalScrollableDistance > 0) {
          progress = -rect.top / totalScrollableDistance;
        }
        
        progress = Math.max(0, Math.min(1, progress));
        setScrollProgress(progress);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const itemHeight = 200;
  const maxTranslate = (careerHighlights.length - 1) * itemHeight;

  // Find the closest active index for updating the stats
  const activeIndex = Math.round(scrollProgress * (careerHighlights.length - 1));
  const activeStats = careerHighlights[activeIndex].stats;
  const prevStats = activeIndex > 0 ? careerHighlights[activeIndex - 1].stats : activeStats;

  return (
    <section className="career" id="career" ref={sectionRef}>
      <div className="career-sticky-container">
        <div className="career__orb orb orb-orange"></div>
        <div className="container">
          <div className="career__header">
            <div className="section-label">Experience</div>
            <h2 className="section-title">My <span>Career</span></h2>
            <p className="section-subtitle">A timeline of my journey and highlights so far.</p>
          </div>
          
          <div className="career-roll-box glass-card">
            
            {/* LEFT HALF: Scrolling Stages & Line */}
            <div className="career-left-panel">
              <div className="timeline-static-line">
                <div className="timeline-static-line-glow"></div>
              </div>

              <div 
                className="career-roll-wrapper"
                style={{ transform: `translateY(-${scrollProgress * maxTranslate}px)` }}
              >
                {careerHighlights.map((item, index) => {
                  const itemProgress = scrollProgress * (careerHighlights.length - 1);
                  const distance = Math.abs(index - itemProgress);
                  
                  const opacity = Math.max(0.1, 1 - distance * 0.7);
                  const scale = Math.max(0.8, 1 - distance * 0.15);
                  const isActive = distance < 0.5;

                  return (
                    <div className={`career-roll-item ${isActive ? 'active' : ''}`} key={index}>
                      <div className="timeline-dot" style={{ transform: `translate(-50%, -50%) scale(${scale})` }}>
                        <div className="timeline-dot-inner"></div>
                      </div>
                      
                      <div 
                        className="timeline-content glass-card"
                        style={{ 
                          opacity, 
                          transform: `scale(${scale}) translateY(${distance * 10}px)` 
                        }}
                      >
                        <span className="roll-date">{item.date}</span>
                        <p className="roll-text">{item.text}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* RIGHT HALF: Fixed Stats panel that upgrades as you scroll */}
            <div className="career-right-panel">
              <div className="career-stats-grid">
                <StatGauge label="BUILD" value={activeStats.build} />
                <StatGauge label="CODE" value={activeStats.code} />
                <StatGauge label="CREATE" value={activeStats.create} />
                <StatGauge label="SHIP" value={activeStats.ship} />
                <StatGauge label="TEAM" value={activeStats.team} />
                <StatGauge label="LEARN" value={activeStats.learn} />
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Career;
