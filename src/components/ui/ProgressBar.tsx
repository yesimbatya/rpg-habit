import styles from './ProgressBar.module.css';

type ProgressVariant = 'gold' | 'ability' | 'weakness' | 'green' | 'blue';
type ProgressSize = 'sm' | 'md' | 'lg';

interface ProgressBarProps {
  value: number;
  max?: number;
  variant?: ProgressVariant;
  size?: ProgressSize;
  showGlow?: boolean;
  className?: string;
  animated?: boolean;
}

export function ProgressBar({
  value,
  max = 100,
  variant = 'gold',
  size = 'md',
  showGlow = false,
  className = '',
  animated = true,
}: ProgressBarProps) {
  const safeValue = Number.isFinite(value) ? value : 0;
  const safeMax = Number.isFinite(max) ? max : 0;
  const hasValidMax = safeMax > 0;
  const clampedValue = hasValidMax ? Math.min(safeMax, Math.max(0, safeValue)) : 0;
  const percentage = hasValidMax ? Math.min(100, Math.max(0, (clampedValue / safeMax) * 100)) : 0;

  return (
    <div className={`${styles.container} ${styles[size]} ${className}`}>
      <div
        className={`${styles.fill} ${styles[variant]} ${showGlow ? styles.glow : ''} ${animated ? styles.animated : ''}`}
        style={{ width: `${percentage}%` }}
        role="progressbar"
        aria-valuenow={clampedValue}
        aria-valuemin={0}
        aria-valuemax={hasValidMax ? safeMax : 0}
      />
    </div>
  );
}
