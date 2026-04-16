import { type ReactNode } from 'react';
import { Drawer } from '../../components/Drawer/Drawer';
import { cn } from '../../utils/cn';
import styles from './CustomerContextDrawer.module.css';

export interface CustomerAsset {
  id: string;
  label: string;
  meta?: string;
  status?: 'ok' | 'warn' | 'alert';
}

export interface RecentTicket {
  id: string;
  subject: string;
  closedAt: string;
  outcome?: string;
}

export interface CustomerContextDrawerProps {
  open: boolean;
  onClose: () => void;
  /** Customer display name. */
  name: string;
  /** Account type: residential / commercial / enterprise. */
  accountType?: string;
  /** Tier: standard / priority / vip. Drives a subtle chip. */
  tier?: 'standard' | 'priority' | 'vip';
  /** Address (one line). */
  address?: string;
  /** Primary contact (name + role). */
  contact?: string;
  /** Phone number. */
  phone?: string;
  /** Email. */
  email?: string;
  /** Assets serviced at this site. */
  assets?: CustomerAsset[];
  /** Recently closed tickets. */
  recent?: RecentTicket[];
  /** Internal notes (free text). */
  notes?: string;
  /** Extra footer actions. */
  footer?: ReactNode;
}

const TIER_LABEL: Record<NonNullable<CustomerContextDrawerProps['tier']>, string> = {
  standard: 'Standard',
  priority: 'Priority',
  vip: 'VIP',
};

/**
 * CustomerContextDrawer — side-panel view of the customer behind a job.
 *
 * Surfaces the information a technician or agent needs before they act:
 * tier, contact, assets, recent history. Pulls from the shared Drawer
 * primitive for layout and accessibility.
 */
export function CustomerContextDrawer({
  open,
  onClose,
  name,
  accountType,
  tier = 'standard',
  address,
  contact,
  phone,
  email,
  assets = [],
  recent = [],
  notes,
  footer,
}: CustomerContextDrawerProps) {
  return (
    <Drawer open={open} onClose={onClose} title={name} size="md" footer={footer}>
      <div className={styles.body}>
        <div className={styles.headerMeta}>
          {accountType && <span className={styles.accountType}>{accountType}</span>}
          <span className={cn(styles.tier, styles[`tier-${tier}`])}>{TIER_LABEL[tier]}</span>
        </div>

        {(address || contact || phone || email) && (
          <section className={styles.section}>
            <h4 className={styles.sectionTitle}>Contact</h4>
            <dl className={styles.facts}>
              {contact && (<div className={styles.fact}><dt>Primary</dt><dd>{contact}</dd></div>)}
              {address && (<div className={styles.fact}><dt>Address</dt><dd>{address}</dd></div>)}
              {phone && (<div className={styles.fact}><dt>Phone</dt><dd className={styles.mono}>{phone}</dd></div>)}
              {email && (<div className={styles.fact}><dt>Email</dt><dd>{email}</dd></div>)}
            </dl>
          </section>
        )}

        {assets.length > 0 && (
          <section className={styles.section}>
            <h4 className={styles.sectionTitle}>Assets on site</h4>
            <ul className={styles.assetList}>
              {assets.map((a) => (
                <li key={a.id} className={styles.asset}>
                  <span className={cn(styles.assetDot, a.status && styles[`asset-${a.status}`])} aria-hidden />
                  <div className={styles.assetBody}>
                    <span className={styles.assetLabel}>{a.label}</span>
                    {a.meta && <span className={styles.assetMeta}>{a.meta}</span>}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}

        {recent.length > 0 && (
          <section className={styles.section}>
            <h4 className={styles.sectionTitle}>Recent tickets</h4>
            <ul className={styles.recentList}>
              {recent.map((t) => (
                <li key={t.id} className={styles.recent}>
                  <span className={styles.recentId}>{t.id}</span>
                  <div className={styles.recentBody}>
                    <span className={styles.recentSubject}>{t.subject}</span>
                    <span className={styles.recentMeta}>
                      Closed {t.closedAt}{t.outcome ? ` · ${t.outcome}` : ''}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}

        {notes && (
          <section className={styles.section}>
            <h4 className={styles.sectionTitle}>Notes</h4>
            <p className={styles.notes}>{notes}</p>
          </section>
        )}
      </div>
    </Drawer>
  );
}
