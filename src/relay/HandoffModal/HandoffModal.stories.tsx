import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { HandoffModal } from './HandoffModal';
import { Button } from '../../components/Button/Button';
import { TECHNICIANS } from '../../fixtures/serviceOps';

const meta: Meta<typeof HandoffModal> = {
  title: 'Handoffs/HandoffModal',
  component: HandoffModal,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
};
export default meta;

type Story = StoryObj<typeof HandoffModal>;

const targets = TECHNICIANS.map((t) => ({
  id: t.id,
  name: t.name,
  description: `${t.region} · ${t.skills.join(', ')}`,
}));

const Template = (props: Partial<React.ComponentProps<typeof HandoffModal>> = {}) => {
  const [open, setOpen] = useState(true);
  const [toId, setToId] = useState<string | null>(null);
  const [reason, setReason] = useState('');
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open handoff</Button>
      <HandoffModal
        open={open}
        onClose={() => setOpen(false)}
        workOrderId="WO-22014"
        workOrderTitle="Rooftop HVAC diagnostic — Northbeam Logistics"
        fromOwner="Priya Shah"
        fromRole="HVAC Tech · North"
        targets={targets}
        toId={toId}
        onSelectTarget={setToId}
        reason={reason}
        onReasonChange={setReason}
        onSubmit={() => setOpen(false)}
        {...props}
      />
    </>
  );
};

export const Reassign: Story = { render: () => <Template kind="reassign" /> };

export const Escalate: Story = {
  render: () => (
    <Template
      kind="escalate"
      context="SLA breached 42m ago. Customer escalated to account manager."
    />
  ),
};

export const ShiftChange: Story = { render: () => <Template kind="shift-change" /> };
