import { PROFILE } from '../data/portfolioData'
import './Navbar.css'

const NAV_LINKS = [
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Journey', href: '#journey' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar({ isDark, onNavigate }) {
  const handleClick = (e, href) => {
    e.preventDefault()
    if (onNavigate) {
      onNavigate(href)
    } else {
      const el = document.querySelector(href)
      el?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className={`site-header ${isDark ? 'is-dark' : ''}`}>
      <div className="layout-grid site-header__inner">
        <div className="site-header__brand">
          <a
            href="#hero"
            className="nav-brand text-medium"
            onClick={(e) => handleClick(e, '#hero')}
          >
            {PROFILE.brand}
          </a>
        </div>

        <nav className="site-header__nav" aria-label="Primary">
          <span className="hover-group site-header__links text-small">
            {NAV_LINKS.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                className="hover-item site-header__link"
                onClick={(e) => handleClick(e, item.href)}
              >
                {item.label}
                {idx < NAV_LINKS.length - 1 ? ',' : ''}
              </a>
            ))}
          </span>
        </nav>

        <div className="site-header__cta">
          <a
            href="#contact"
            className="main-btn"
            onClick={(e) => handleClick(e, '#contact')}
          >
            <span className="main-btn__icon" aria-hidden="true" />
            <span className="main-btn__clip">
              <span className="main-btn__from">Talk to me</span>
              <span className="main-btn__to" aria-hidden="true">
                Talk to me
              </span>
            </span>
          </a>
        </div>
      </div>
    </header>
  )
}
