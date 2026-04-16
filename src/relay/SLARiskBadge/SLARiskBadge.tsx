import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '../../utils/cn';
import styles from './SLARiskBadge.module.css';

export type SLAStatus = 'on-track' | 'at-risk' | 'breached' | 'paused';

export interface SLARiskBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** SLA state. Drives color and icon. */
  status: SLAStatus;
  /** Time remaining or elapsed-past-due, e.g. "42m", "2h 10m", "-3h". */
  dueIn?: string;
  /** Explicit text label; overrides the default per-status label. */
  label?: string;
  /** Size variant. `sm` fits inside dense rows. */
  size?: 'sm' | 'md';
}

const LABELS: Record<SLAStatus, string> = {
  'on-track': 'On track',
  'at-risk': 'At risk',
  breached: 'Breached',
  paused: 'Paused',
};

/**
 * SLARiskBadge — scan-first SLA indicator.
 *
 * Purpose-built for Relay: every queue row, work-order card, and job
 * detail pane shows one of these so dispatchers can triage at a glance.
 * Colors map 1:1 to `--relay-color-sla-*` tokens.
 */
export const SLARiskBadge = forwardRef<HTMLSpanElement, SLARiskBadgeProps>(
  ({ status, dueIn, label, size = 'md', className, ...rest }, ref) => {
    const text = label ?? LABELS[status];
    return (
      <span
        ref={ref}
        className={cn(styles.root, styles[status], styles[size], className)}
        role="status"
        aria-label={dueIn ? `${text}, ${dueIn}` : text}
        {...rest}
      >
        <span className={styles.dot} aria-hidden />
        <span className={styles.label}>{text}</span>
        {dueIn && <span className={styles.due}>{dueIn}</span>}
      </span>
    );
  }
);

SLARiskBadge.displayName = 'SLARiskBadge';
