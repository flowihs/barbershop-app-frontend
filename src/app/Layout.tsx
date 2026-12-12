import styles from './styles/Layout.module.css';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Bell, Settings } from 'lucide-react';
import BottomNav from '../shared/ui/BottomNav/BottomNav';
import Logo from '../shared/ui/Logo/Logo';
import { SocialLinksModal } from '../features/social-links';

const pageTitles: Record<string, string> = {
  '/': '',
  '/schedule': 'Записи',
  '/profile': 'Профиль',
  '/notifications': 'Уведомления',
  '/settings': 'Настройки',
  '/barber-services': 'Услуги',
  '/barber-services/create': 'Создать услугу',
}

const mainPaths = ['/', '/schedule', '/profile'];

function Layout() {
  const location = useLocation();
  const navigate = useNavigate();

  const currentTitle = pageTitles[location.pathname];
  const isMainPage = mainPaths.includes(location.pathname);

  const handleBack = () => {
    const hasHistory = (window.history.state?.idx ?? 0) > 0;
    if (hasHistory) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.brand}>
          {isMainPage ? (
            <>
              <Logo />
              <span className={styles.appName}>Trimly</span>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={handleBack}
                aria-label="Go back"
                className={styles.backLink}
              >
                <ArrowLeft size={24} />
              </button>
              <h1 className={styles.title}>
                {currentTitle}
              </h1>
            </>
          )}
        </div>

        {isMainPage && (
          <div className={styles.actions}>
            <button
              type="button"
              className={styles.actionButton}
              onClick={() => navigate('/notifications')}
              aria-label="Notifications"
            >
              <Bell className={styles.actionIcon} />
            </button>
            <button
              type="button"
              className={styles.actionButton}
              onClick={() => navigate('/settings')}
              aria-label="Settings"
            >
              <Settings className={styles.actionIcon} />
            </button>
          </div>
        )}
      </header>

      <main className={styles.main}>
        <Outlet />
      </main>

      <BottomNav />
      <SocialLinksModal />
    </div>
  )
}

export default Layout
