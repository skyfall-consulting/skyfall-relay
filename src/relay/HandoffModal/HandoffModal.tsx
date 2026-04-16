import { type ReactNode } from 'react';
import { Modal } from '../../components/Modal/Modal';
import { Button } from '../../components/Button/Button';
import { Textarea } from '../../components/Textarea/Textarea';
import { Select } from '../../components/Select/Select';
import { cn } from '../../utils/cn';
import styles from './HandoffModal.module.css';

export type HandoffKind = 'reassign' | 'escalate' | 'shift-change' | 'reroute';

export interface HandoffTarget {
  id: string;
  name: string;
  description?: string;
}

export interface HandoffModalProps {
  open: boolean;
  onClose: () => void;
  /** Work order being handed off. */
  workOrderId: string;
  workOrderTitle: string;
  /** Current owner — shown in the "From" block. */
  fromOwner: string;
  fromRole?: string;
  /** Candidate receivers — each a selectable target. */
  targets: HandoffTarget[];
  /** Selected target id. */
  toId: string | null;
  onSelectTarget: (id: string) => void;
  /** Reason for the handoff. */
  reason: string;
  onReasonChange: (value: string) => void;
  /** Kind of handoff — drives copy and icon. */
  kind?: HandoffKind;
  /** Submit handler. */
  onSubmit: () => void;
  /** Optional supplementary context (SLA, recent notes). */
  context?: ReactNode;
}

const KIND_TITLE: Record<HandoffKind, string> = {
  reassign: 'Reassign work order',
  escalate: 'Escalate work order',
  'shift-change': 'Hand off to next shift',
  reroute: 'Re-route work order',
};

const KIND_CTA: Record<HandoffKind, string> = {
  reassign: 'Reassign',
  escalate: 'Escalate',
  'shift-change': 'Hand off',
  reroute: 'Re-route',
};

/**
 * HandoffModal — transfer a work order with context intact.
 *
 * Wraps the core Modal. Forces the dispatcher to supply a target
 * and a reason so the receiving party inherits full context — the
 * single biggest source of dropped information in service ops.
 */
export function HandoffModal({
  open,
  onClose,
  workOrderId,
  workOrderTitle,
  fromOwner,
  fromRole,
  targets,
  toId,
  onSelectTarget,
  reason,
  onReasonChange,
  kind = 'reassign',
  onSubmit,
  context,
}: HandoffModalProps) {
  const selected = targets.find((t) => t.id === toId) ?? null;
  const canSubmit = !!toId && reason.trim().length > 4;

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={KIND_TITLE[kind]}
      size="md"
      footer={
        <div className={styles.footer}>
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button variant="primary" disabled={!canSubmit} onClick={onSubmit}>
            {KIND_CTA[kind]}
          </Button>
        </div>
      }
    >
      <div className={styles.body}>
        <div className={styles.summary}>
          <span className={styles.id}>{workOrderId}</span>
          <span className={styles.title}>{workOrderTitle}</span>
        </div>

        <div className={styles.flow}>
          <div className={styles.party}>
            <span className={styles.partyLabel}>From</span>
            <span className={styles.partyName}>{fromOwner}</span>
            {fromRole && <span className={styles.partyMeta}>{fromRole}</span>}
          </div>
          <span className={styles.arrow} aria-hidden>→</span>
          <div className={cn(styles.party, !selected && styles.partyEmpty)}>
            <span className={styles.partyLabel}>To</span>
            <span className={styles.partyName}>{selected?.name ?? 'Select a target'}</span>
            {selected?.description && <span className={styles.partyMeta}>{selected.description}</span>}
          </div>
        </div>

        <label className={styles.field}>
          <span className={styles.fieldLabel}>Target</span>
          <Select
            value={toId ?? ''}
            onChange={(e) => onSelectTarget(e.target.value)}
          >
            <option value="" disabled>
              Choose a technician or team…
            </option>
            {targets.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name}{t.description ? ` — ${t.description}` : ''}
              </option>
            ))}
          </Select>
        </label>

        <label className={styles.field}>
          <span className={styles.fieldLabel}>Handoff note</span>
          <Textarea
            value={reason}
            onChange={(e) => onReasonChange(e.target.value)}
            placeholder="Summarize status, blockers, and what the receiver needs to know."
            rows={4}
          />
          <span className={styles.hint}>
            Required. The receiver won't have your conversation history.
          </span>
        </label>

        {context && <div className={styles.context}>{context}</div>}
      </div>
    </Modal>
  );
}
