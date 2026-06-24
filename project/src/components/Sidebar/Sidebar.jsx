import { NavLink } from 'react-router-dom'
import './Sidebar.css'

const navItems = [
  { label: 'Dashboard', path: '/dashboard' },
  { label: 'Guru', path: '/guru' },
  { label: 'Siswa', path: '/siswa' },
]

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar__avatar">
        <div className="sidebar__avatar-circle">
          <span>A</span>
        </div>
        <span className="sidebar__avatar-label">Admin</span>
      </div>
      <nav className="sidebar__nav">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              'sidebar__link' + (isActive ? ' sidebar__link--active' : '')
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
