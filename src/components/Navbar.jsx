import './Navbar.css'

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
            className="nav-brand"
            onClick={(e) => handleClick(e, '#hero')}
          >
            tanmaysaxena.me
          </a>
        </div>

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
