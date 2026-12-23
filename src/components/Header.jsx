import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { mainNav } from '../data/navigation'
import Brand from './Brand'
import MobileNav from './MobileNav'
import NavDropdown from './NavDropdown'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  // Stop the page behind the mobile menu from scrolling
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
  }, [menuOpen])

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <Brand onClick={closeMenu} />

          <nav className="main-nav" aria-label="Primary">
            <ul className="nav-list">
              {mainNav.map((item) =>
                item.children ? (
                  <NavDropdown key={item.to} item={item} />
                ) : (
                  <li key={item.to} className="nav-item">
                    <NavLink
                      to={item.to}
                      className={({ isActive }) =>
                        isActive ? 'nav-link is-active' : 'nav-link'
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                )
              )}
            </ul>
            <Link to="/inquire" className="nav-cta">
              Book Consultation
            </Link>
          </nav>

          <button
            type="button"
            className={menuOpen ? 'menu-toggle open' : 'menu-toggle'}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className="bar" />
            <span className="bar" />
            <span className="bar" />
          </button>
        </div>
      </header>

      <MobileNav open={menuOpen} onNavigate={closeMenu} />
    </>
  )
}

export default Header
