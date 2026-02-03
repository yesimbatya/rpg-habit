import { useGameStore } from '../../stores/gameStore';
import { Card, ProgressBar, Badge, SectionTitle } from '../ui';
import styles from './Treasury.module.css';

export function Treasury() {
  const { treasury } = useGameStore();
  const hasGoal = treasury.goal > 0;
  const rawPercentage = hasGoal ? (treasury.current / treasury.goal) * 100 : 0;
  const percentage = Math.max(0, Math.min(100, Math.round(rawPercentage)));
  const progressValue = hasGoal ? treasury.current : 0;
  const progressMax = hasGoal ? treasury.goal : 0;

  return (
    <Card className={styles.container}>
      <div className={styles.header}>
        <SectionTitle>TREASURY — MONTHLY GOAL</SectionTitle>
        <div className={styles.amount}>
          <span className={styles.current}>${treasury.current.toLocaleString()}</span>
          <span className={styles.goal}>/ ${treasury.goal.toLocaleString()}</span>
          <Badge variant="gold">{percentage}%</Badge>
        </div>
      </div>

      <ProgressBar value={progressValue} max={progressMax} variant="gold" size="lg" showGlow />

      <div className={styles.pipeline}>
        PIPELINE: <span className={styles.pipelineValue}>${treasury.pipeline.toLocaleString()}</span>
      </div>
    </Card>
  );
}
