import type { Meta, StoryObj } from '@storybook/react-vite';
import { ServiceRequestCard } from './ServiceRequestCard';
import { SERVICE_REQUESTS } from '../../fixtures/serviceOps';

const meta: Meta<typeof ServiceRequestCard> = {
  title: 'Signals/ServiceRequestCard',
  component: ServiceRequestCard,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
};
export default meta;

type Story = StoryObj<typeof ServiceRequestCard>;

const urgent = SERVICE_REQUESTS[0];
const high = SERVICE_REQUESTS[1];
const breached = SERVICE_REQUESTS[3];

export const Urgent: Story = {
  args: {
    id: urgent.id,
    subject: urgent.subject,
    description: urgent.description,
    customer: urgent.customer,
    priority: urgent.priority,
    slaStatus: urgent.slaStatus,
    slaDueIn: '42m',
    channel: urgent.channel,
    openedAt: '4h ago',
    category: urgent.category,
  },
};

export const OnTrack: Story = {
  args: {
    id: high.id,
    subject: high.subject,
    description: high.description,
    customer: high.customer,
    priority: high.priority,
    slaStatus: high.slaStatus,
    slaDueIn: '5h 12m',
    channel: high.channel,
    openedAt: '2h ago',
    category: high.category,
  },
};

export const Breached: Story = {
  args: {
    id: breached.id,
    subject: breached.subject,
    description: breached.description,
    customer: breached.customer,
    priority: breached.priority,
    slaStatus: breached.slaStatus,
    slaDueIn: '-3h',
    channel: breached.channel,
    openedAt: 'Yesterday 6:20 PM',
    category: breached.category,
  },
};

export const Selected: Story = {
  args: { ...OnTrack.args!, selected: true, onSelect: () => {} },
};

export const Stack: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 720 }}>
      {SERVICE_REQUESTS.map((sr) => (
        <ServiceRequestCard
          key={sr.id}
          id={sr.id}
          subject={sr.subject}
          description={sr.description}
          customer={sr.customer}
          priority={sr.priority}
          slaStatus={sr.slaStatus}
          slaDueIn={sr.slaStatus === 'breached' ? '-3h' : sr.slaStatus === 'at-risk' ? '42m' : '5h'}
          channel={sr.channel}
          category={sr.category}
          openedAt="Today"
          onSelect={() => {}}
        />
      ))}
    </div>
  ),
};
