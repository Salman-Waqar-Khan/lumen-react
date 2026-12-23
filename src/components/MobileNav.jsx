import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { mainNav } from '../data/navigation'

function MobileNavItem({ item, onNavigate }) {
  const [expanded, setExpanded] = useState(false)

  const link = (
    <NavLink
      to={item.to}
      className={({ isActive }) => (isActive ? 'm-link is-active' : 'm-link')}
      onClick={onNavigate}
    >
      {item.label}
    </NavLink>
  )

  if (!item.children) {
    return <li>{link}</li>
  }

  return (
    <li>
      <div className="m-drop-head">
        {link}
        <button
          type="button"
          className="m-sub-toggle"
          aria-expanded={expanded}
          aria-label={`Toggle ${item.label.toLowerCase()} submenu`}
          onClick={() => setExpanded(!expanded)}
        >
          <span className="caret" />
        </button>
      </div>
      <ul className={expanded ? 'm-sub open' : 'm-sub'}>
        {item.children.map((child) => (
          <li key={child.to}>
            <Link to={child.to} onClick={onNavigate}>
              {child.label}
            </Link>
          </li>
        ))}
      </ul>
    </li>
  )
}

function MobileNav({ open, onNavigate }) {
  return (
    <nav className={open ? 'mobile-nav open' : 'mobile-nav'} aria-label="Mobile">
      <ul>
        {mainNav.map((item) => (
          <MobileNavItem key={item.to} item={item} onNavigate={onNavigate} />
        ))}
      </ul>
    </nav>
  )
}

export default MobileNav
