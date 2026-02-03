import { useGameStore } from '../../stores/gameStore';
import { ProgressBar, SectionTitle, Tooltip } from '../ui';
import styles from './PlayerProfile.module.css';

export function PlayerProfile() {
  const { player, abilities, weaknesses, activeEffects } = useGameStore();

  return (
    <aside className={styles.container}>
      <div className={styles.portraitFrame}>
        <div className={styles.portraitPlaceholder}>{player.name.charAt(0)}</div>
      </div>

      <div className={styles.playerName}>{player.name}</div>

      <section className={styles.section}>
        <SectionTitle>ABILITIES</SectionTitle>
        <div className={styles.statList}>
          {abilities.map((ability) => (
            <Tooltip key={ability.id} content={ability.tooltip}>
              <div className={styles.statRow}>
                <span className={styles.statIconPlus}>✦</span>
                <span className={styles.statName}>{ability.name}</span>
                <div className={styles.statBarContainer}>
                  <ProgressBar value={ability.progress} variant="ability" size="sm" />
                </div>
              </div>
            </Tooltip>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <SectionTitle>WEAKNESSES</SectionTitle>
        <div className={styles.statList}>
          {weaknesses.map((weakness) => (
            <div key={weakness.id} className={styles.statRow}>
              <span className={styles.statIconMinus}>−</span>
              <span className={styles.statNameWeakness}>{weakness.name}</span>
              <div className={styles.statBarContainer}>
                <ProgressBar value={weakness.severity} variant="weakness" size="sm" />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <SectionTitle>ACTIVE EFFECTS</SectionTitle>
        <div className={styles.effectsList}>
          {activeEffects.map((effect) => (
            <div
              key={effect.id}
              className={`${styles.effectItem} ${effect.type === 'positive' ? styles.positive : styles.negative}`}
            >
              <span className={styles.effectIcon}>◆</span>
              <span>{effect.name}</span>
            </div>
          ))}
        </div>
      </section>
    </aside>
  );
}
