import { useRef, useState } from 'react';
import styles from './styles/BarberSchedule.module.css';
import { MonthCalendar, MonthSwitcher, type MonthCalendarHandle } from '../../shared/ui/Calendar';
import { BarberAppointmentCard, type AppointmentStatus } from '../../entities/appointment';

const today = new Date();
const markedDates = [0, 2, 5, 9, 14, 21].map(
  (offset) => new Date(today.getFullYear(), today.getMonth(), today.getDate() + offset),
);

const appointments: {
  id: number;
  name: string;
  serviceDescription: string;
  time: string;
  duration: string;
  status: AppointmentStatus;
}[] = [
  {
    id: 1,
    name: 'Чел',
    serviceDescription: 'Удлиненная стрижка',
    time: '10:30',
    duration: '45 минут сеанс',
    status: 'done',
  },
  {
    id: 2,
    name: 'Чел',
    serviceDescription: 'Удлиненная стрижка',
    time: '10:59',
    duration: '45 минут сеанс',
    status: 'in-progress',
  },
  {
    id: 3,
    name: 'Чел',
    serviceDescription: 'Удлиненная стрижка',
    time: '10:59',
    duration: '45 минут сеанс',
    status: 'cancelled',
  },
  {
    id: 4,
    name: 'Чел',
    serviceDescription: 'Удлиненная стрижка',
    time: '10:59',
    duration: '45 минут сеанс',
    status: 'done',
  },
  {
    id: 5,
    name: 'Чел',
    serviceDescription: 'Удлиненная стрижка',
    time: '10:59',
    duration: '45 минут сеанс',
    status: 'in-progress',
  },
];

function BarberSchedule() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());

  const calendarRef = useRef<MonthCalendarHandle>(null);

  return (
    <div className={styles.schedule}>
      <MonthSwitcher
        month={currentMonth}
        onPrev={() => calendarRef.current?.goToMonth(-1)}
        onNext={() => calendarRef.current?.goToMonth(1)}
      />

      <MonthCalendar
        ref={calendarRef}
        month={currentMonth}
        onMonthChange={setCurrentMonth}
        selectedDate={selectedDate}
        onSelect={setSelectedDate}
        markedDates={markedDates}
        keyboardNavigation
      />

      <div className={styles.divider}>
        <span className={styles.handle} />
      </div>

      {appointments.map((item) => (
        <BarberAppointmentCard
          key={item.id}
          name={item.name}
          serviceDescription={item.serviceDescription}
          time={item.time}
          duration={item.duration}
          status={item.status}
        />
      ))}
    </div>
  );
}

export { BarberSchedule };
