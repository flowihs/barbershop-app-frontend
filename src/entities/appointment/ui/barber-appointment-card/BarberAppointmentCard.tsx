import styles from './styles/BarberAppointmentCard.module.css';
import type { AppointmentStatus } from '../../model/types';

const statusLabels: Record<AppointmentStatus, string> = {
  done: 'Выполнено',
  'in-progress': 'В процессе',
  cancelled: 'Отменено',
};

const statusClassNames: Record<AppointmentStatus, string> = {
  done: styles.done,
  'in-progress': styles.inProgress,
  cancelled: styles.cancelled,
};

interface BarberAppointmentCardProps {
  name: string;
  serviceDescription: string;
  time: string;
  duration: string;
  status: AppointmentStatus;
}

function BarberAppointmentCard({
  name,
  serviceDescription,
  time,
  duration,
  status,
}: BarberAppointmentCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <p className={styles.name}>{name}</p>
        <span className={`${styles.status} ${statusClassNames[status]}`}>
          {statusLabels[status]}
        </span>
      </div>
      <p className={styles.service}>{serviceDescription}</p>
      <div className={styles.meta}>
        <svg
          className={styles.icon}
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
        <span className={styles.time}>{time}</span>
        <span className={styles.dot}>•</span>
        <span className={styles.duration}>{duration}</span>
      </div>
      <div className={styles.actions}>
        <button type="button" className={styles.write}>Написать</button>
        <button type="button" className={styles.remove} aria-label="Удалить">✕</button>
      </div>
    </div>
  );
}

export { BarberAppointmentCard };
