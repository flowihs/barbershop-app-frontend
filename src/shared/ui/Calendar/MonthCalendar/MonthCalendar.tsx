import { forwardRef, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react';
import { animate, motion, useMotionValue, type PanInfo } from 'motion/react';
import styles from './styles/MonthCalendar.module.css';
import { isSameDay } from '../../../lib/date/isSameDay';

const weekdays = ['ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ', 'ВС'];

const SWIPE_DISTANCE = 60;
const SWIPE_VELOCITY = 400;

const EMPTY_DATES: Date[] = [];

const getDateKey = (date: Date) =>
  `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;

const isWeekend = (date: Date) => date.getDay() === 0 || date.getDay() === 6;

const getCalendarDays = (month: Date): Date[] => {
  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const offset = (new Date(year, monthIndex, 1).getDay() + 6) % 7;

  return Array.from(
    { length: 42 },
    (_, index) => new Date(year, monthIndex, index - offset + 1),
  );
};

interface MonthPaneProps {
  month: Date;
  selectedDate: Date;
  markedKeys: Set<string>;
  onSelect: (date: Date) => void;
}

function MonthPane({ month, selectedDate, markedKeys, onSelect }: MonthPaneProps) {
  const days = useMemo(() => getCalendarDays(month), [month]);

  return (
    <div className={styles.pane}>
      {days.map((day) => {
        const isCurrentMonth = day.getMonth() === month.getMonth();
        const isSelected = isSameDay(day, selectedDate);
        const isMarked = markedKeys.has(getDateKey(day));

        return (
          <button
            key={day.toISOString()}
            type="button"
            className={[
              styles.day,
              isWeekend(day) ? styles.weekend : '',
              !isCurrentMonth ? styles.outside : '',
              isSelected ? styles.active : '',
            ].join(' ')}
            onClick={() => onSelect(day)}
          >
            {day.getDate()}
            {isMarked && <span className={styles.mark} />}
          </button>
        );
      })}
    </div>
  );
}

interface MonthCalendarProps {
  month: Date;
  onMonthChange: (month: Date) => void;
  selectedDate: Date;
  onSelect: (date: Date) => void;
  markedDates?: Date[];
  keyboardNavigation?: boolean;
}

interface MonthCalendarHandle {
  goToMonth: (delta: number) => Promise<void>;
}

const MonthCalendar = forwardRef<MonthCalendarHandle, MonthCalendarProps>(function MonthCalendar({
  month: currentMonth,
  onMonthChange,
  selectedDate,
  onSelect,
  markedDates = EMPTY_DATES,
  keyboardNavigation = false,
}, ref) {
  const [width, setWidth] = useState(0);

  const viewportRef = useRef<HTMLDivElement>(null);
  const isAnimating = useRef(false);
  const x = useMotionValue(0);

  const markedKeys = useMemo(
    () => new Set(markedDates.map(getDateKey)),
    [markedDates],
  );

  useEffect(() => {
    const measure = () => setWidth(viewportRef.current?.offsetWidth ?? 0);
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  const prevMonth = useMemo(
    () => new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1),
    [currentMonth],
  );
  const nextMonth = useMemo(
    () => new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1),
    [currentMonth],
  );

  const goToMonth = async (delta: number) => {
    if (isAnimating.current) return;
    isAnimating.current = true;
    await animate(x, -delta * width, { duration: 0.2, ease: 'easeOut' });
    onMonthChange(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + delta, 1));
    x.set(0);
    isAnimating.current = false;
  };

  useEffect(() => {
    if (!keyboardNavigation) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') goToMonth(-1);
      if (event.key === 'ArrowRight') goToMonth(1);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  useImperativeHandle(ref, () => ({ goToMonth }));

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    const { x: distance } = info.offset;
    const { x: velocity } = info.velocity;
    if (Math.abs(distance) > SWIPE_DISTANCE || Math.abs(velocity) > SWIPE_VELOCITY) {
      goToMonth(distance < 0 ? 1 : -1);
    } else {
      animate(x, 0, { type: 'spring', stiffness: 400, damping: 40 });
    }
  };

  return (
    <div className={styles.calendar}>
      <div className={styles.weekdays}>
        {weekdays.map((weekday, index) => (
          <span
            key={weekday}
            className={`${styles.weekday} ${index >= 5 ? styles.weekendHeader : ''}`}
          >
            {weekday}
          </span>
        ))}
      </div>

      <div ref={viewportRef} className={styles.viewport}>
        <motion.div
          className={styles.track}
          style={{ x }}
          drag="x"
          dragMomentum={false}
          dragConstraints={{ left: -width, right: width }}
          dragElastic={0.1}
          onDragEnd={handleDragEnd}
        >
          <MonthPane month={prevMonth} selectedDate={selectedDate} markedKeys={markedKeys} onSelect={onSelect} />
          <MonthPane month={currentMonth} selectedDate={selectedDate} markedKeys={markedKeys} onSelect={onSelect} />
          <MonthPane month={nextMonth} selectedDate={selectedDate} markedKeys={markedKeys} onSelect={onSelect} />
        </motion.div>
      </div>
    </div>
  );
});

export { MonthCalendar, type MonthCalendarHandle };
