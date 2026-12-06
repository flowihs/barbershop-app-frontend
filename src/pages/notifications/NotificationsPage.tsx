import styles from './styles/NotificationsPage.module.css';

function NotificationsPage() {
  return (
    <section className={styles.page}>
      <p className={styles.message}>Уведомлений пока нет</p>
    </section>
  );
}

export default NotificationsPage;
