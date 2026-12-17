import { useState } from 'react'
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
            <a key={link.href} href={link.href} onClick={closeMenu}>{link.label}</a>
          ))}
          <a className="navigation-contact" href="#contact" onClick={closeMenu}>
            Let&apos;s talk <Icon name="arrow-up-right" size={15} />
          </a>
        </div>
      </nav>
    </header>
  )
}

export default SiteHeader
