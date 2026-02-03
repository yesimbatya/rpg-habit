import { useState } from 'react';
import { getDailyTip, getRandomTip } from '../../utils/tips';
import type { Tip } from '../../utils/tips';
import styles from './DailyTip.module.css';

const categoryIcons = {
  motivation: '💪',
  productivity: '⚡',
  mindset: '🧠',
  health: '💚',
};

export function DailyTip() {
  const [tip, setTip] = useState<Tip>(getDailyTip());
  const [isAnimating, setIsAnimating] = useState(false);

  const refreshTip = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setTip(getRandomTip());
      setIsAnimating(false);
    }, 300);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <span className={styles.label}>
          {categoryIcons[tip.category]} DAILY INSIGHT
        </span>
        <button
          type="button"
          className={styles.refreshButton}
          onClick={refreshTip}
          aria-label="Get new tip"
        >
          ↻
        </button>
      </div>
      <p className={`${styles.text} ${isAnimating ? styles.fadeOut : styles.fadeIn}`}>
        "{tip.text}"
      </p>
      {tip.author && (
        <span className={styles.author}>— {tip.author}</span>
      )}
    </div>
  );
}
