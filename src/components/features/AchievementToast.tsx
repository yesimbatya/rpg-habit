import { useEffect, useState, useRef } from 'react';
import { useGameStore } from '../../stores/gameStore';
import { playSound } from '../../utils/sounds';
import type { Achievement } from '../../types';
import styles from './AchievementToast.module.css';

export function AchievementToast() {
  const { achievements, settings } = useGameStore();
  const [queue, setQueue] = useState<Achievement[]>([]);
  const [currentToast, setCurrentToast] = useState<Achievement | null>(null);
  const previousAchievementsRef = useRef<Achievement[]>(achievements);

  // Detect newly unlocked achievements
  useEffect(() => {
    const previouslyUnlocked = previousAchievementsRef.current
      .filter(a => a.unlockedAt)
      .map(a => a.id);

    const newlyUnlocked = achievements.filter(
      a => a.unlockedAt && !previouslyUnlocked.includes(a.id)
    );

    if (newlyUnlocked.length > 0) {
      setQueue(prev => [...prev, ...newlyUnlocked]);
    }

    previousAchievementsRef.current = achievements;
  }, [achievements]);

  // Process queue
  useEffect(() => {
    if (queue.length > 0 && !currentToast) {
      const [next, ...rest] = queue;
      setCurrentToast(next);
      setQueue(rest);
      playSound('achievement', settings.soundEnabled);

      const timer = setTimeout(() => {
        setCurrentToast(null);
      }, 4000);

      return () => clearTimeout(timer);
    }
  }, [queue, currentToast, settings.soundEnabled]);

  if (!currentToast) return null;

  return (
    <div className={styles.toast}>
      <div className={styles.icon}>{currentToast.icon}</div>
      <div className={styles.content}>
        <span className={styles.label}>ACHIEVEMENT UNLOCKED</span>
        <span className={styles.name}>{currentToast.name}</span>
        <span className={styles.description}>{currentToast.description}</span>
      </div>
      <div className={`${styles.rarity} ${styles[currentToast.rarity]}`}>
        {currentToast.rarity}
      </div>
    </div>
  );
}
