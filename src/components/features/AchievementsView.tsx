import { useGameStore } from '../../stores/gameStore';
import { Card, CardHeader, SectionTitle, ProgressBar } from '../ui';
import type { AchievementRarity } from '../../types';
import styles from './AchievementsView.module.css';

const rarityColors: Record<AchievementRarity, string> = {
  common: '#9ca3af',
  rare: '#3b82f6',
  epic: '#8b5cf6',
  legendary: '#f59e0b',
};

export function AchievementsView() {
  const { achievements, stats } = useGameStore();

  const unlockedCount = achievements.filter((a) => a.unlockedAt).length;
  const totalCount = achievements.length;

  const sortedAchievements = [...achievements].sort((a, b) => {
    // Unlocked first, then by rarity
    if (a.unlockedAt && !b.unlockedAt) return -1;
    if (!a.unlockedAt && b.unlockedAt) return 1;
    const rarityOrder = { legendary: 0, epic: 1, rare: 2, common: 3 };
    return rarityOrder[a.rarity] - rarityOrder[b.rarity];
  });

  return (
    <div className={styles.container}>
      {/* Stats Overview */}
      <Card className={styles.statsCard}>
        <div className={styles.statsGrid}>
          <div className={styles.stat}>
            <span className={styles.statValue}>{stats.totalObjectivesCompleted}</span>
            <span className={styles.statLabel}>Objectives</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statValue}>{stats.totalQuestsCompleted}</span>
            <span className={styles.statLabel}>Quests</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statValue}>{stats.totalXpEarned}</span>
            <span className={styles.statLabel}>Total XP</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statValue}>{stats.longestStreak}</span>
            <span className={styles.statLabel}>Best Streak</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statValue}>{stats.totalDaysPlayed}</span>
            <span className={styles.statLabel}>Days Played</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statValue}>{unlockedCount}/{totalCount}</span>
            <span className={styles.statLabel}>Achievements</span>
          </div>
        </div>
      </Card>

      {/* Achievements Grid */}
      <Card>
        <CardHeader>
          <SectionTitle>ACHIEVEMENTS</SectionTitle>
          <span className={styles.count}>{unlockedCount} / {totalCount} UNLOCKED</span>
        </CardHeader>

        <div className={styles.achievementsGrid}>
          {sortedAchievements.map((achievement) => {
            const isUnlocked = !!achievement.unlockedAt;
            const progress = achievement.progress ?? 0;
            const maxProgress = achievement.maxProgress ?? 1;

            return (
              <div
                key={achievement.id}
                className={`${styles.achievement} ${isUnlocked ? styles.unlocked : styles.locked}`}
                style={{ '--rarity-color': rarityColors[achievement.rarity] } as React.CSSProperties}
              >
                <div className={styles.achievementIcon}>
                  {isUnlocked ? achievement.icon : '🔒'}
                </div>
                <div className={styles.achievementInfo}>
                  <span className={styles.achievementName}>{achievement.name}</span>
                  <span className={styles.achievementDesc}>{achievement.description}</span>
                  {!isUnlocked && achievement.maxProgress && (
                    <div className={styles.achievementProgress}>
                      <ProgressBar
                        value={progress}
                        max={maxProgress}
                        variant="gold"
                        size="sm"
                      />
                      <span className={styles.progressText}>{progress}/{maxProgress}</span>
                    </div>
                  )}
                </div>
                <span className={`${styles.rarity} ${styles[achievement.rarity]}`}>
                  {achievement.rarity}
                </span>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
