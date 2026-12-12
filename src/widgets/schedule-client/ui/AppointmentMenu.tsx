import { useEffect, useRef, useState } from 'react';
import styles from '../styles/ClientSchedule.module.css';

function AppointmentMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  return (
    <div className={styles.dropdown} ref={rootRef}>
      <button
        type="button"
        className={styles.menuTrigger}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Меню"
      >
        ⋯
      </button>
      {isOpen && (
        <div className={styles.menuList}>
          <button type="button" className={styles.cancel}>Отменить</button>
        </div>
      )}
    </div>
  );
}

export { AppointmentMenu };
