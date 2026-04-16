import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '../../utils/cn';
import { SLARiskBadge, type SLAStatus } from '../SLARiskBadge/SLARiskBadge';
import styles from './ServiceRequestCard.module.css';

export type Priority = 'low' | 'medium' | 'high' | 'urgent';
export type Channel = 'phone' | 'email' | 'portal' | 'chat' | 'sensor';

export interface ServiceRequestCardProps extends HTMLAttributes<HTMLElement> {
  /** Ticket/request reference, e.g. "SR-10482". Rendered in mono. */
  id: string;
  /** One-line subject. */
  subject: string;
  /** 1–2 line description. */
  description?: string;
  /** Customer / account name. */
  customer: string;
  /** Priority tier — drives the left accent stripe. */
  priority: Priority;
  /** SLA status for the embedded badge. */
  slaStatus: SLAStatus;
  /** Countdown / elapsed-past-due for the SLA badge. */
  slaDueIn?: string;
  /** Intake channel — shown as a chip. */
  channel?: Channel;
  /** Opened-at timestamp string (already formatted). */
  openedAt?: string;
  /** Category tag (e.g. "HVAC", "Plumbing"). */
  category?: string;
  /** Whether the card is selected in a queue. */
  selected?: boolean;
  /** Click handler — when provided, the card becomes a button. */
  onSelect?: () => void;
  /** Optional trailing actions. */
  actions?: ReactNode;
}

const CHANNEL_LABEL: Record<Channel, string> = {
  phone: 'Phone',
  email: 'Email',
  portal: 'Portal',
  chat: 'Chat',
  sensor: 'Sensor',
};

/**
 * ServiceRequestCard — intake surface for a single incoming request.
 *
 * Used in Signals queues and triage lanes. Makes ownership, priority,
 * SLA, and channel self-declaring so dispatchers can triage without
 * opening the record.
 */
export const ServiceRequestCard = forwardRef<HTMLElement, ServiceRequestCardProps>(
  (
    {
      id,
      subject,
      description,
      customer,
      priority,
      slaStatus,
      slaDueIn,
      channel,
      openedAt,
      category,
      selected,
      onSelect,
      actions,
      className,
      ...rest
    },
    ref
  ) => {
    const Tag = (onSelect ? 'button' : 'article') as unknown as 'article';
    const tagProps: Record<string, unknown> = onSelect
      ? { type: 'button', onClick: onSelect }
      : {};
    return (
      <Tag
        ref={ref as React.Ref<HTMLElement>}
        className={cn(
          styles.root,
          styles[`priority-${priority}`],
          selected && styles.selected,
          onSelect && styles.interactive,
          className
        )}
        {...tagProps}
        {...rest}
      >
        <span className={cn(styles.stripe, styles[`stripe-${priority}`])} aria-hidden />

        <div className={styles.body}>
          <header className={styles.header}>
            <span className={styles.id}>{id}</span>
            <span className={cn(styles.priority, styles[`priority-chip-${priority}`])}>
              {priority.toUpperCase()}
            </span>
            <div className={styles.headerSpacer} />
            <SLARiskBadge size="sm" status={slaStatus} dueIn={slaDueIn} />
          </header>

          <h3 className={styles.subject}>{subject}</h3>
          {description && <p className={styles.description}>{description}</p>}

          <footer className={styles.footer}>
            <span className={styles.customer}>{customer}</span>
            <span className={styles.dot} aria-hidden>·</span>
            {category && <span className={styles.meta}>{category}</span>}
            {category && <span className={styles.dot} aria-hidden>·</span>}
            {channel && <span className={styles.channel}>{CHANNEL_LABEL[channel]}</span>}
            {openedAt && (
              <>
                <span className={styles.dot} aria-hidden>·</span>
                <time className={styles.meta}>{openedAt}</time>
              </>
            )}
            {actions && <span className={styles.actions}>{actions}</span>}
          </footer>
        </div>
      </Tag>
    );
  }
);

ServiceRequestCard.displayName = 'ServiceRequestCard';
