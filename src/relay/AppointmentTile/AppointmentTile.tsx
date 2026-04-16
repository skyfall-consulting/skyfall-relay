import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '../../utils/cn';
import type { JobStatus, Priority } from '../WorkOrderRow/WorkOrderRow';
import styles from './AppointmentTile.module.css';

export interface AppointmentTileProps extends HTMLAttributes<HTMLDivElement> {
  /** Work-order reference. */
  workOrderId: string;
  /** Short title rendered on the tile. */
  title: string;
  /** Customer or site location (one line). */
  location: string;
  /** Appointment window — "09:00–11:00" etc. */
  window: string;
  /** Job status — drives color. */
  status: JobStatus;
  /** Priority — drives the left stripe. */
  priority: Priority;
  /** Compact variant for dense boards. */
  compact?: boolean;
  /** Whether the tile is draggable (visual affordance only). */
  draggable?: boolean;
  /** Whether the tile is currently selected. */
  selected?: boolean;
}

/**
 * AppointmentTile — a single scheduled job on a dispatch timeline.
 *
 * Pairs with DispatchBoard. Shows enough to triage in one glance:
 * priority stripe, window, title, location, and status color.
 */
export const AppointmentTile = forwardRef<HTMLDivElement, AppointmentTileProps>(
  (
    {
      workOrderId,
      title,
      location,
      window,
      status,
      priority,
      compact,
      draggable,
      selected,
      className,
      ...rest
    },
    ref
  ) => (
    <div
      ref={ref}
      className={cn(
        styles.tile,
        styles[`status-${status}`],
        compact && styles.compact,
        draggable && styles.draggable,
        selected && styles.selected,
        className
      )}
      role="listitem"
      aria-label={`${title} at ${location}, ${window}`}
      {...rest}
    >
      <span className={cn(styles.stripe, styles[`priority-${priority}`])} aria-hidden />
      <div className={styles.content}>
        <div className={styles.meta}>
          <span className={styles.window}>{window}</span>
          <span className={styles.id}>{workOrderId}</span>
        </div>
        <span className={styles.title}>{title}</span>
        <span className={styles.location}>{location}</span>
      </div>
    </div>
  )
);

AppointmentTile.displayName = 'AppointmentTile';
