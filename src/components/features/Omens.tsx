import { useGameStore } from '../../stores/gameStore';
import { Card, CardHeader, SectionTitle } from '../ui';
import type { OmenType } from '../../types';
import styles from './Omens.module.css';

const omenIcons: Record<OmenType, string> = {
  warning: '⚠',
  danger: '✕',
  success: '▶',
  info: '◆',
};

export function Omens() {
  const { omens, removeOmen } = useGameStore();

  return (
    <Card className={styles.container}>
      <CardHeader>
        <SectionTitle>OMENS & WARNINGS</SectionTitle>
        <span className={styles.count}>{omens.length}</span>
      </CardHeader>

      <div className={styles.list}>
        {omens.map((omen) => (
          <button
            key={omen.id}
            className={`${styles.omen} ${styles[omen.type]}`}
            onClick={() => removeOmen(omen.id)}
            type="button"
            aria-label={`Dismiss omen: ${omen.text}`}
            title="Click to dismiss"
          >
            <span className={styles.icon} aria-hidden="true">
              {omenIcons[omen.type]}
            </span>
            <span className={styles.text}>{omen.text}</span>
          </button>
        ))}
      </div>
    </Card>
  );
}
