import styles from './styles/BottomNav.module.css';
import { useLocation } from 'react-router';
import { House, Calendar, User } from 'lucide-react';
import { Link } from "react-router";

interface NavItem {
  id: number
  path: string
  label: string
  icon: React.ReactNode
}

const NAV_ITEMS: NavItem[] = [
  {
    id: 1,
    path: '/',
    label: 'Главная',
    icon: (
      <House />
    ),
  },
  {
    id: 2,
    path: '/schedule',
    label: 'Записи',
    icon: (
      <Calendar />
    ),
  },
  {
    id: 3,
    path: '/profile',
    label: 'Профиль',
    icon: (
      <User />
    ),
  },
]

function BottomNav() {
  const location = useLocation();

  return (
    <nav className={styles.nav}>
      <div className={styles.items}>
        {NAV_ITEMS.map((item) => {
          const isActive = location.pathname === item.path
          return (
            <Link
              key={item.id}
              to={item.path}
              className={`${styles.link} ${isActive ? styles.active : styles.inactive}`}
            >
              <div className={`${isActive ? styles.activeIcon : styles.fds}`}>
                {item.icon}
              </div>
              <span className={styles.label}>{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}

export default BottomNav
