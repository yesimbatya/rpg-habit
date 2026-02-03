import { useGameStore } from '../../stores/gameStore';
import { Card, CardHeader, ProgressBar, SectionTitle } from '../ui';
import styles from './Milestones.module.css';

export function Milestones() {
  const { milestones } = useGameStore();

  // Calculate current phase
  const currentPhase = milestones.findIndex((m) => m.active && !m.locked) + 1 || 1;

  return (
    <Card>
      <CardHeader>
        <SectionTitle>CAMPAIGN PROGRESS</SectionTitle>
        <span className={styles.phase}>PHASE {currentPhase}</span>
      </CardHeader>

      <div className={styles.list}>
        {milestones.map((milestone) => (
          <div
            key={milestone.id}
            className={`${styles.milestone} ${milestone.locked ? styles.locked : ''} ${milestone.active ? styles.active : ''}`}
          >
            <div className={styles.number}>{milestone.id}</div>
            <div className={styles.content}>
              <div className={styles.name}>{milestone.name}</div>
              {!milestone.locked && (
                <ProgressBar value={milestone.progress} variant="gold" size="sm" />
              )}
            </div>
            <span className={styles.percent}>
              {milestone.locked ? 'LOCKED' : `${milestone.progress}%`}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
}
