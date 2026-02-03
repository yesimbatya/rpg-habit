import { useGameStore } from '../../stores/gameStore';
import { ProgressBar } from '../ui';
import styles from './XPBar.module.css';

export function XPBar() {
  const { player } = useGameStore();

  return (
    <div className={styles.container}>
      <div className={styles.levelBadge}>
        <span className={styles.levelNumber}>{player.level}</span>
      </div>

      <div className={styles.xpInfo}>
        <div className={styles.header}>
          <span className={styles.title}>{player.title}</span>
          <span className={styles.xpText}>
            {player.xp} / {player.xpToNextLevel} XP
          </span>
        </div>
        <ProgressBar value={player.xp} max={player.xpToNextLevel} variant="gold" size="md" showGlow />
      </div>

      {player.streak > 0 && (
        <div className={styles.streak} title={`${player.streak} day streak!`}>
          <span className={styles.streakIcon}>🔥</span>
          <span className={styles.streakCount}>{player.streak}</span>
        </div>
      )}
    </div>
  );
}
