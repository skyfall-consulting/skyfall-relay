import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '../../utils/cn';
import { SLARiskBadge, type SLAStatus } from '../SLARiskBadge/SLARiskBadge';
import type { JobStatus, Priority } from '../WorkOrderRow/WorkOrderRow';
import styles from './JobDetailPanel.module.css';

export interface JobTimelineEvent {
  id: string;
  at: string;
  kind: 'created' | 'assigned' | 'dispatched' | 'note' | 'status' | 'attachment' | 'handoff';
  actor: string;
  summary: string;
}

export interface JobDetailPanelProps extends HTMLAttributes<HTMLElement> {
  id: string;
  title: string;
  status: JobStatus;
  priority: Priority;
  slaStatus: SLAStatus;
  slaDueIn?: string;
  customer: string;
  address?: string;
  assignee?: string | null;
  scheduledFor?: string;
  durationMin?: number;
  description?: string;
  category?: string;
  timeline?: JobTimelineEvent[];
  /** Trailing action slot in the header. */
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
 * JobDetailPanel — focused service-record surface.
 *
 * A one-page view of a work order: header with SLA and status, core
 * facts, and a timeline of what happened. Designed as the right-pane
 * detail view in a master/detail layout.
 */
export const JobDetailPanel = forwardRef<HTMLElement, JobDetailPanelProps>(
  (
    {
      id,
      title,
      status,
      priority,
      slaStatus,
      slaDueIn,
      customer,
      address,
      assignee,
      scheduledFor,
      durationMin,
      description,
      category,
      timeline = [],
      actions,
      className,
      ...rest
    },
    ref
  ) => (
    <section
      ref={ref}
      className={cn(styles.panel, className)}
      aria-labelledby={`${id}-title`}
      {...rest}
    >
      <header className={styles.header}>
        <div className={styles.headerMeta}>
          <span className={styles.id}>{id}</span>
          <span className={cn(styles.status, styles[`status-${status}`])}>{STATUS_LABEL[status]}</span>
          <span className={cn(styles.priority, styles[`priority-${priority}`])}>{priority.toUpperCase()}</span>
        </div>
        <h2 className={styles.title} id={`${id}-title`}>{title}</h2>
        <div className={styles.headerRow}>
          <SLARiskBadge status={slaStatus} dueIn={slaDueIn} />
          {actions && <div className={styles.actions}>{actions}</div>}
        </div>
      </header>

      <dl className={styles.facts}>
        <div className={styles.fact}>
          <dt>Customer</dt>
          <dd>{customer}</dd>
        </div>
        {address && (
          <div className={styles.fact}>
            <dt>Address</dt>
            <dd>{address}</dd>
          </div>
        )}
        <div className={styles.fact}>
          <dt>Assignee</dt>
          <dd>{assignee ?? <span className={styles.muted}>Unassigned</span>}</dd>
        </div>
        {scheduledFor && (
          <div className={styles.fact}>
            <dt>Scheduled</dt>
            <dd>
              <span className={styles.mono}>{scheduledFor}</span>
              {durationMin != null && <span className={styles.duration}> · {durationMin} min</span>}
            </dd>
          </div>
        )}
        {category && (
          <div className={styles.fact}>
            <dt>Category</dt>
            <dd>{category}</dd>
          </div>
        )}
      </dl>

      {description && (
        <div className={styles.description}>
          <h3 className={styles.sectionTitle}>Description</h3>
          <p>{description}</p>
        </div>
      )}

      {timeline.length > 0 && (
        <div className={styles.timelineWrap}>
          <h3 className={styles.sectionTitle}>Activity</h3>
          <ol className={styles.timeline}>
            {timeline.map((evt) => (
              <li key={evt.id} className={styles.event}>
                <span className={cn(styles.eventDot, styles[`event-${evt.kind}`])} aria-hidden />
                <div className={styles.eventBody}>
                  <div className={styles.eventLine}>
                    <span className={styles.eventActor}>{evt.actor}</span>
                    <span className={styles.eventTime}>{evt.at}</span>
                  </div>
                  <span className={styles.eventSummary}>{evt.summary}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      )}
    </section>
  )
);

JobDetailPanel.displayName = 'JobDetailPanel';
