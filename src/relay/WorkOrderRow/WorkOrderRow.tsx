import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '../../utils/cn';
import { SLARiskBadge, type SLAStatus } from '../SLARiskBadge/SLARiskBadge';
import styles from './WorkOrderRow.module.css';

export type JobStatus =
  | 'new'
  | 'triaged'
  | 'scheduled'
  | 'dispatched'
  | 'in-progress'
  | 'on-hold'
  | 'completed'
  | 'cancelled';

export type Priority = 'low' | 'medium' | 'high' | 'urgent';

export interface WorkOrderRowProps extends HTMLAttributes<HTMLElement> {
  id: string;
  title: string;
  customer: string;
  address?: string;
  assignee?: string | null;
  priority: Priority;
  status: JobStatus;
  slaStatus: SLAStatus;
  slaDueIn?: string;
  scheduledFor?: string;
  durationMin?: number;
  selected?: boolean;
  /** Fires when the row is activated. */
  onSelect?: () => void;
  /** Trailing action slot (e.g. assign button, menu). */
  actions?: ReactNode;
}

const STATUS_LABEL: Record<JobStatus, string> = {
  new: 'New',
  triaged: 'Triaged',
  scheduled: 'Scheduled',
  dispatched: 'Dispatched',
  'in-progress': 'In progress',
  'on-hold': 'On hold',
  completed: 'Completed',
  cancelled: 'Cancelled',
};

/**
 * WorkOrderRow — dense row used in Queues and backlog views.
 *
 * Keeps scan-first ordering: id → title → customer → assignee →
 * status → priority → SLA. Optimized for tables with 50+ rows.
 */
export const WorkOrderRow = forwardRef<HTMLElement, WorkOrderRowProps>(
  (
    {
      id,
      title,
      customer,
      address,
      assignee,
      priority,
      status,
      slaStatus,
      slaDueIn,
      scheduledFor,
      durationMin,
      selected,
      onSelect,
      actions,
      className,
      ...rest
    },
    ref
  ) => {
    const Tag = (onSelect ? 'button' : 'div') as unknown as 'div';
    const tagProps: Record<string, unknown> = onSelect
      ? { type: 'button', onClick: onSelect }
      : {};
    return (
      <Tag
        ref={ref as React.Ref<HTMLDivElement>}
        className={cn(
          styles.row,
          selected && styles.selected,
          onSelect && styles.interactive,
          className
        )}
        {...tagProps}
        {...rest}
      >
        <span className={cn(styles.priorityDot, styles[`priority-${priority}`])} aria-label={`Priority: ${priority}`} />

        <div className={styles.idCol}>
          <span className={styles.id}>{id}</span>
          <span className={cn(styles.status, styles[`status-${status}`])}>{STATUS_LABEL[status]}</span>
        </div>

        <div className={styles.titleCol}>
          <span className={styles.title}>{title}</span>
          <span className={styles.customer}>{customer}{address ? ` · ${address}` : ''}</span>
        </div>

        <div className={styles.assigneeCol}>
          {assignee ? (
            <>
              <span className={styles.avatar} aria-hidden>{initials(assignee)}</span>
              <span className={styles.assigneeName}>{assignee}</span>
            </>
          ) : (
            <span className={styles.unassigned}>Unassigned</span>
          )}
        </div>

        <div className={styles.scheduleCol}>
          {scheduledFor && <span className={styles.when}>{scheduledFor}</span>}
          {durationMin != null && <span className={styles.duration}>{durationMin}m</span>}
        </div>

        <div className={styles.slaCol}>
          <SLARiskBadge size="sm" status={slaStatus} dueIn={slaDueIn} />
        </div>

        {actions && <div className={styles.actions}>{actions}</div>}
      </Tag>
    );
  }
);

WorkOrderRow.displayName = 'WorkOrderRow';

function initials(name: string) {
  return name
    .split(' ')
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase();
}
