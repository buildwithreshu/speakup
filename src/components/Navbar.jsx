import { NavLink } from 'react-router-dom'
import styles from './Navbar.module.css'

const NAV_ITEMS = [
  { to: '/',          icon: 'ti-home',        label: 'Home' },
  { to: '/practice',  icon: 'ti-microphone',  label: 'Practice' },
  { to: '/interview', icon: 'ti-briefcase',   label: 'Interview' },
  { to: '/dashboard', icon: 'ti-chart-bar',   label: 'Dashboard' },
  { to: '/history',   icon: 'ti-history',     label: 'History' },
  { to: '/profile',   icon: 'ti-user',        label: 'Profile' },
]

export default function Navbar() {
  return (
    <header className={styles.topbar}>
      <div className={styles.logo}>
        <span className={styles.dot} aria-hidden="true"/>
        SpeakUp
      </div>
      <nav className={styles.nav} aria-label="Main navigation">
        {NAV_ITEMS.map(({ to, icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `${styles.navBtn} ${isActive ? styles.active : ''}`
            }
          >
            <i className={`ti ${icon}`} aria-hidden="true" />
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}