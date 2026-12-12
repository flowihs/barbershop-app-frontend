import styles from './styles/SchedulePage.module.css';
import { useUserStore } from '../../entities/account';
import { ClientSchedule } from '../../widgets/schedule-client/ClientSchedule';
import { BarberSchedule } from '../../widgets/schedule-barber/BarberSchedule';

function SchedulePage() {
  const role = useUserStore((state) => state.user?.role);

  return (
    <div className={styles.page}>
      {role === 'BARBER' ? <BarberSchedule /> : <ClientSchedule />}
    </div>
  );
}

export default SchedulePage;
