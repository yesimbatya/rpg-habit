import { useEffect, useState } from 'react';
import { useGameStore } from '../../stores/gameStore';
import { playSound } from '../../utils/sounds';
import styles from './LevelUpNotification.module.css';

export function LevelUpNotification() {
  const { player, settings } = useGameStore();
  const [show, setShow] = useState(false);
  const [lastLevel, setLastLevel] = useState(player.level);
  const [displayLevel, setDisplayLevel] = useState(player.level);

  useEffect(() => {
    if (player.level > lastLevel) {
      setDisplayLevel(player.level);
      setShow(true);
      playSound('levelUp', settings.soundEnabled);

      const timer = setTimeout(() => {
        setShow(false);
      }, 3000);

      setLastLevel(player.level);
      return () => clearTimeout(timer);
    }
  }, [player.level, lastLevel, settings.soundEnabled]);

  if (!show) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.notification}>
        <div className={styles.stars}>✨</div>
        <div className={styles.content}>
          <span className={styles.label}>LEVEL UP!</span>
          <span className={styles.level}>{displayLevel}</span>
          <span className={styles.title}>{player.title}</span>
        </div>
        <div className={styles.stars}>✨</div>
      </div>
    </div>
  );
}
