import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '../../utils/cn';
import { SLARiskBadge, type SLAStatus } from '../SLARiskBadge/SLARiskBadge';
import type { JobStatus, Priority } from '../WorkOrderRow/WorkOrderRow';
import styles from './MobileJobCard.module.css';

export interface MobileJobCardProps extends HTMLAttributes<HTMLElement> {
  id: string;
  title: string;
  customer: string;
  address: string;
  window: string;
  status: JobStatus;
  priority: Priority;
  slaStatus: SLAStatus;
  slaDueIn?: string;
  /** Distance-away string, e.g. "4.2 mi · 11 min". */
  distance?: string;
  /** Primary action — "Start", "Resume", "Log work", etc. */
  primaryAction?: { label: string; onClick: () => void };
  /** Secondary actions rendered as a right-aligned row. */
  secondaryActions?: ReactNode;
}

/**
 * MobileJobCard — the first surface a field technician sees.
 *
 * Optimized for one-handed use: large touch targets, high-contrast
 * priority stripe, address and window in thumb-reach. Primary action
 * is a full-width button so it works with gloves.
 */
export const MobileJobCard = forwardRef<HTMLElement, MobileJobCardProps>(
  (
    {
      id,
      title,
      customer,
      address,
      window,
      status,
      priority,
      slaStatus,
      slaDueIn,
      distance,
      primaryAction,
      secondaryActions,
      className,
      ...rest
    },
    ref
  ) => (
    <article
      ref={ref}
      className={cn(styles.card, className)}
      aria-labelledby={`${id}-title`}
      {...rest}
    >
      <header className={styles.head}>
        <span className={cn(styles.stripe, styles[`priority-${priority}`])} aria-hidden />
        <div className={styles.headText}>
          <div className={styles.metaRow}>
            <span className={styles.id}>{id}</span>
            <span className={cn(styles.status, styles[`status-${status}`])}>
              {status.replace('-', ' ').toUpperCase()}
            </span>
          </div>
          <h3 className={styles.title} id={`${id}-title`}>{title}</h3>
          <span className={styles.customer}>{customer}</span>
        </div>
        <SLARiskBadge size="sm" status={slaStatus} dueIn={slaDueIn} className={styles.sla} />
      </header>

      <dl className={styles.facts}>
        <div className={styles.fact}>
          <dt>Window</dt>
          <dd className={styles.mono}>{window}</dd>
        </div>
        {distance && (
          <div className={styles.fact}>
            <dt>Distance</dt>
            <dd className={styles.mono}>{distance}</dd>
          </div>
        )}
        <div className={cn(styles.fact, styles.factFull)}>
          <dt>Address</dt>
          <dd>{address}</dd>
        </div>
      </dl>

      {(primaryAction || secondaryActions) && (
        <footer className={styles.footer}>
          {primaryAction && (
            <button
              type="button"
              className={styles.primary}
              onClick={primaryAction.onClick}
            >
              {primaryAction.label}
            </button>
          )}
          {secondaryActions && (
            <div className={styles.secondary}>{secondaryActions}</div>
          )}
        </footer>
      )}
    </article>
  )
);

MobileJobCard.displayName = 'MobileJobCard';
