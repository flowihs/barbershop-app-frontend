import styles from './styles/MonthSwitcher.module.css';

interface MonthSwitcherProps {
  month: Date;
  onPrev: () => void;
  onNext: () => void;
}

function MonthSwitcher({ month, onPrev, onNext }: MonthSwitcherProps) {
  const label = month.toLocaleDateString('ru-RU', {
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className={styles.switcher}>
      <button
        type="button"
        className={styles.arrow}
        onClick={onPrev}
        aria-label="Предыдущий месяц"
      >
        ‹
      </button>
      <span className={styles.label}>
        {label.charAt(0).toUpperCase() + label.slice(1)}
      </span>
      <button
        type="button"
        className={styles.arrow}
        onClick={onNext}
        aria-label="Следующий месяц"
      >
        ›
      </button>
    </div>
  );
}

export { MonthSwitcher };
