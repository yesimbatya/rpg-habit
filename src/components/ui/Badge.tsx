import type { ReactNode } from 'react';
import styles from './Badge.module.css';

type BadgeVariant = 'gold' | 'success' | 'warning' | 'danger' | 'info' | 'dim';

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
  outline?: boolean;
}

export function Badge({ children, variant = 'gold', className = '', outline = false }: BadgeProps) {
  return (
    <span className={`${styles.badge} ${styles[variant]} ${outline ? styles.outline : ''} ${className}`}>
      {children}
    </span>
  );
}
