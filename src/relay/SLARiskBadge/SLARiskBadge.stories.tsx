import type { Meta, StoryObj } from '@storybook/react-vite';
import { SLARiskBadge } from './SLARiskBadge';

const meta: Meta<typeof SLARiskBadge> = {
  title: 'Signals/SLARiskBadge',
  component: SLARiskBadge,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
};
export default meta;

type Story = StoryObj<typeof SLARiskBadge>;

export const OnTrack: Story = { args: { status: 'on-track', dueIn: '4h 12m' } };
export const AtRisk: Story = { args: { status: 'at-risk', dueIn: '42m' } };
export const Breached: Story = { args: { status: 'breached', dueIn: '-3h' } };
export const Paused: Story = { args: { status: 'paused' } };

export const AllStates: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-start' }}>
      <SLARiskBadge status="on-track" dueIn="4h 12m" />
      <SLARiskBadge status="at-risk" dueIn="42m" />
      <SLARiskBadge status="breached" dueIn="-3h" />
      <SLARiskBadge status="paused" />
    </div>
  ),
};

export const Small: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 8 }}>
      <SLARiskBadge size="sm" status="on-track" dueIn="5h" />
      <SLARiskBadge size="sm" status="at-risk" dueIn="42m" />
      <SLARiskBadge size="sm" status="breached" dueIn="-1h" />
    </div>
  ),
};
