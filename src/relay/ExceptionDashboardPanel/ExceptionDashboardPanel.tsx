import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '../../utils/cn';
import styles from './ExceptionDashboardPanel.module.css';

export type ExceptionSeverity = 'info' | 'warn' | 'critical';

export interface ExceptionItem {
  id: string;
  severity: ExceptionSeverity;
  /** Short headline, e.g. "SLA breached on WO-22013". */
  title: string;
  /** One-line supporting context. */
  detail?: string;
  /** Timestamp / "since" string. */
  since?: string;
  /** Link target or click handler — rendered as a button if provided. */
  onSelect?: () => void;
  /** Owner / responsible party. */
  owner?: string;
}

export interface ExceptionDashboardPanelProps extends HTMLAttributes<HTMLElement> {
  /** Panel title. Defaults to "Exceptions". */
  title?: string;
  /** Grouped KPI counters for the header row. */
  counters?: {
    label: string;
    value: number | string;
    tone?: ExceptionSeverity | 'neutral';
  }[];
  /** Full exception feed, newest first. */
  items: ExceptionItem[];
  /** Trailing action slot in the header. */
  actions?: ReactNode;
  /** Empty-state message when items is []. */
  emptyMessage?: string;
}

/**
 * ExceptionDashboardPanel — supervisor triage surface.
 *
 * The command center view: top-line counters, then a ranked list of
 * exceptions needing human attention. Severity drives color; each row
 * is a one-click pivot into the affected record.
 */
export const ExceptionDashboardPanel = forwardRef<HTMLElement, ExceptionDashboardPanelProps>(
  (
    { title = 'Exceptions', counters = [], items, actions, emptyMessage = 'Nothing needs attention right now.', className, ...rest },
    ref
  ) => (
    <section
      ref={ref}
      className={cn(styles.panel, className)}
      aria-label={title}
      {...rest}
    >
      <header className={styles.header}>
        <h3 className={styles.title}>{title}</h3>
        {actions && <div className={styles.actions}>{actions}</div>}
      </header>

      {counters.length > 0 && (
        <div className={styles.counters} role="group" aria-label="Exception counters">
          {counters.map((c) => (
            <div key={c.label} className={cn(styles.counter, styles[`tone-${c.tone ?? 'neutral'}`])}>
              <span className={styles.counterValue}>{c.value}</span>
              <span className={styles.counterLabel}>{c.label}</span>
            </div>
          ))}
        </div>
      )}

      {items.length === 0 ? (
        <p className={styles.empty}>{emptyMessage}</p>
      ) : (
        <ul className={styles.list}>
          {items.map((item) => {
            const Tag = (item.onSelect ? 'button' : 'div') as unknown as 'div';
            const tagProps: Record<string, unknown> = item.onSelect
              ? { type: 'button', onClick: item.onSelect }
              : {};
            return (
              <li key={item.id} className={styles.listItem}>
                <Tag
                  {...tagProps}
                  className={cn(
                    styles.row,
                    styles[`severity-${item.severity}`],
                    item.onSelect && styles.interactive
                  )}
                >
                  <span className={styles.severityDot} aria-hidden />
                  <div className={styles.rowBody}>
                    <div className={styles.rowTitleLine}>
                      <span className={styles.rowTitle}>{item.title}</span>
                      {item.since && <span className={styles.rowSince}>{item.since}</span>}
                    </div>
                    {item.detail && <span className={styles.rowDetail}>{item.detail}</span>}
                    {item.owner && <span className={styles.rowOwner}>Owner · {item.owner}</span>}
                  </div>
                </Tag>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  )
);

ExceptionDashboardPanel.displayName = 'ExceptionDashboardPanel';
