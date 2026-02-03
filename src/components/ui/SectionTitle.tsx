import type { ReactNode } from 'react';
import styles from './SectionTitle.module.css';

interface SectionTitleProps {
  children: ReactNode;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'span';
}

export function SectionTitle({ children, className = '', as: Component = 'h3' }: SectionTitleProps) {
  return <Component className={`${styles.title} ${className}`}>{children}</Component>;
}
