import { NavLink } from 'react-router'
import './Navigation.css'

const links = [
  { to: '/', label: 'Odkrywaj', end: true },
  { to: '/do-obejrzenia', label: 'Do obejrzenia' },
  { to: '/obejrzane', label: 'Obejrzane' },
]

function getLinkClassName({ isActive }) {
  return isActive ? 'nav__link nav__link--active' : 'nav__link'
}

function Navigation() {
  return (
    <nav className="nav" aria-label="Główna nawigacja">
      <ul className="nav__list">
        {links.map(({ to, label, end }) => (
          <li key={to}>
            <NavLink to={to} end={end} className={getLinkClassName}>
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Navigation
