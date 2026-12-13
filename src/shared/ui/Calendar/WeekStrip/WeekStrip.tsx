import {
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import styles from './styles/WeekStrip.module.css';
import { MonthSwitcher } from '../MonthSwitcher/MonthSwitcher';
import { isSameDay } from '../../../lib/date/isSameDay';

const getMonthDays = (date: Date): Date[] => {
  const daysCount = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  return Array.from(
    { length: daysCount },
    (_, index) => new Date(date.getFullYear(), date.getMonth(), index + 1),
  );
};

function WeekStrip() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const days = getMonthDays(currentMonth);
  const stripRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({ active: false, startX: 0, startScroll: 0, moved: false });

  useEffect(() => {
    const strip = stripRef.current;
    const active = strip?.querySelector<HTMLElement>(`.${styles.active}`);
    if (!strip || !active) return;
    strip.scrollLeft = active.offsetLeft - strip.clientWidth / 2 + active.clientWidth / 2;
  }, [currentMonth]);

  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;

    const handleWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      event.preventDefault();
      strip.scrollLeft += event.deltaY;
    };

    strip.addEventListener('wheel', handleWheel, { passive: false });
    return () => strip.removeEventListener('wheel', handleWheel);
  }, []);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || !stripRef.current) return;
    dragRef.current = {
      active: true,
      startX: event.clientX,
      startScroll: stripRef.current.scrollLeft,
      moved: false,
    };
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.active || !stripRef.current) return;
    const distance = event.clientX - drag.startX;
    if (Math.abs(distance) > 5) drag.moved = true;
    stripRef.current.scrollLeft = drag.startScroll - distance;
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  const handleClickCapture = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (!dragRef.current.moved) return;
    event.preventDefault();
    event.stopPropagation();
    dragRef.current.moved = false;
  };

  const shiftMonth = (delta: number) => {
    setCurrentMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() + delta, 1));
  };

  return (
    <div className={styles.week}>
      <MonthSwitcher
        month={currentMonth}
        onPrev={() => shiftMonth(-1)}
        onNext={() => shiftMonth(1)}
      />

      <div
        className={styles.strip}
        ref={stripRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        onClickCapture={handleClickCapture}
      >
        {days.map((day) => {
          const isSelected = isSameDay(day, selectedDate);
          const weekday = day
            .toLocaleDateString('ru-RU', { weekday: 'short' })
            .replace('.', '')
            .toUpperCase();

          return (
            <button
              key={day.getDate()}
              type="button"
              className={`${styles.day} ${isSelected ? styles.active : ''}`}
              onClick={() => setSelectedDate(day)}
            >
              <span className={styles.weekday}>{weekday}</span>
              <span className={styles.number}>{day.getDate()}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export { WeekStrip };
