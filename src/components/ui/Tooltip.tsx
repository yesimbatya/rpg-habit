import { useId, useState } from 'react';
import type { ReactNode } from 'react';
import styles from './Tooltip.module.css';

interface TooltipProps {
  content: string;
  children: ReactNode;
  position?: 'right' | 'left' | 'top' | 'bottom';
}

export function Tooltip({ content, children, position = 'right' }: TooltipProps) {
  const [isVisible, setIsVisible] = useState(false);
  const tooltipId = useId();
  const hasContent = content.trim().length > 0;
  const showTooltip = isVisible && hasContent;

  return (
    <div
      className={styles.container}
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
      onFocus={() => setIsVisible(true)}
      onBlur={() => setIsVisible(false)}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          setIsVisible(false);
        }
      }}
      tabIndex={0}
      aria-describedby={showTooltip ? tooltipId : undefined}
    >
      {children}
      {showTooltip && (
        <div id={tooltipId} role="tooltip" className={`${styles.tooltip} ${styles[position]}`}>
          {content}
        </div>
      )}
    </div>
  );
}
