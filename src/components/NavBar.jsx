import { NavLink } from 'react-router-dom'
import './NavBar.css'

export default function NavBar() {
  const links = [
    { to: '/', label: 'Home', end: true },
    { to: '/courses', label: 'Courses' },
    { to: '/feedback', label: 'Feedback' },
  ]
  return (
    <nav className="nav">
      <div className="nav__inner">
        <NavLink to="/" className="nav__brand">
          Million Dollar Connection
        </NavLink>
        <div className="nav__links">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `nav__link${isActive ? ' nav__link--active' : ''}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  )
}
