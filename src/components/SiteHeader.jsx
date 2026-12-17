import { useEffect, useState } from 'react'
import Icon from './Icon.jsx'

const links = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#education', label: 'Education' },
  { href: '#resume', label: 'Resume' },
]

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const sectionIds = ['home', 'about', 'skills', 'projects', 'education', 'resume', 'contact']
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActiveSection(visible.target.id)
      },
      { rootMargin: '-25% 0px -55%', threshold: [0.05, 0.25, 0.5] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="site-header">
      <nav className="header-inner section-shell" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Yves Torres, home">
          <span className="brand-mark">Y<span>.</span></span>
          <span className="brand-name">Yves Torres<span>DEVELOPER IN THE MAKING</span></span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} size={21} />
        </button>
        <div className={`navigation${menuOpen ? ' navigation-open' : ''}`} id="primary-navigation">
          {links.map((link) => (
            <a
              key={link.href}
              className={activeSection === link.href.slice(1) ? 'navigation-active' : ''}
              href={link.href}
              onClick={closeMenu}
              aria-current={activeSection === link.href.slice(1) ? 'page' : undefined}
            >
              {link.label}
            </a>
          ))}
          <a
            className={`navigation-contact${activeSection === 'contact' ? ' navigation-active' : ''}`}
            href="#contact"
            onClick={closeMenu}
            aria-current={activeSection === 'contact' ? 'page' : undefined}
          >
            Let&apos;s talk <Icon name="arrow-up-right" size={15} />
          </a>
        </div>
      </nav>
    </header>
  )
}

export default SiteHeader
