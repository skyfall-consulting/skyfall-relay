import type { Meta, StoryObj } from '@storybook/react-vite';
import { WorkOrderRow } from './WorkOrderRow';
import { WORK_ORDERS } from '../../fixtures/serviceOps';

const meta: Meta<typeof WorkOrderRow> = {
  title: 'Queues/WorkOrderRow',
  component: WorkOrderRow,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
};
export default meta;

type Story = StoryObj<typeof WorkOrderRow>;

const urgent = WORK_ORDERS[0];
const unassigned = WORK_ORDERS[2];

export const Urgent: Story = {
  args: {
    id: urgent.id,
    title: urgent.title,
    customer: urgent.customer,
    address: urgent.address,
    assignee: urgent.assignee,
    priority: urgent.priority,
    status: urgent.status,
    slaStatus: urgent.slaStatus,
    slaDueIn: urgent.slaDueIn,
    scheduledFor: '1:30 PM',
    durationMin: urgent.durationMin,
    onSelect: () => {},
  },
};

export const Unassigned: Story = {
  args: {
    id: unassigned.id,
    title: unassigned.title,
    customer: unassigned.customer,
    address: unassigned.address,
    assignee: null,
    priority: unassigned.priority,
    status: unassigned.status,
    slaStatus: unassigned.slaStatus,
    slaDueIn: unassigned.slaDueIn,
    scheduledFor: 'Tomorrow 10 AM',
    durationMin: unassigned.durationMin,
    onSelect: () => {},
  },
};

export const Queue: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, minWidth: 960 }}>
      {WORK_ORDERS.map((wo) => (
        <WorkOrderRow
          key={wo.id}
          id={wo.id}
          title={wo.title}
          customer={wo.customer}
          address={wo.address}
          assignee={wo.assignee}
          priority={wo.priority}
          status={wo.status}
          slaStatus={wo.slaStatus}
          slaDueIn={wo.slaDueIn}
          scheduledFor={wo.status === 'completed' ? 'Yesterday' : '1:30 PM'}
          durationMin={wo.durationMin}
          onSelect={() => {}}
        />
      ))}
    </div>
  ),
};
