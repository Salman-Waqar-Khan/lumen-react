import { useRef } from 'react'
import { Link, NavLink } from 'react-router-dom'

// Opening and closing is done in CSS with :hover and :focus-within
function NavDropdown({ item }) {
  const listRef = useRef(null)

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      listRef.current.querySelector('a').focus()
    }
  }

  return (
    <li className="nav-item has-drop">
      <NavLink
        to={item.to}
        className={({ isActive }) =>
          isActive ? 'nav-link is-active' : 'nav-link'
        }
        aria-haspopup="true"
        onKeyDown={handleKeyDown}
      >
        {item.label} <span className="caret" />
      </NavLink>
      <ul className="dropdown" ref={listRef}>
        <li className="drop-label">{item.heading}</li>
        {item.children.map((link) => (
          <li key={link.to}>
            <Link to={link.to}>{link.label}</Link>
          </li>
        ))}
      </ul>
    </li>
  )
}

export default NavDropdown
