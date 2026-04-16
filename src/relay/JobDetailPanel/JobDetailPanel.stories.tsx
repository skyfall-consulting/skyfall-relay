import type { Meta, StoryObj } from '@storybook/react-vite';
import { JobDetailPanel } from './JobDetailPanel';
import { Button } from '../../components/Button/Button';

const meta: Meta<typeof JobDetailPanel> = {
  title: 'Service Records/JobDetailPanel',
  component: JobDetailPanel,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
};
export default meta;

type Story = StoryObj<typeof JobDetailPanel>;

const timeline = [
  { id: '1', at: '08:12', kind: 'created' as const, actor: 'Avery Chen', summary: 'Opened via phone — tenants reported warm air on floors 3–5.' },
  { id: '2', at: '08:18', kind: 'assigned' as const, actor: 'Dispatch', summary: 'Assigned to Priya Shah (HVAC · North region).' },
  { id: '3', at: '08:45', kind: 'note' as const, actor: 'Priya Shah', summary: 'Confirmed rooftop unit breaker trip. ETA 13:30.' },
  { id: '4', at: '13:32', kind: 'dispatched' as const, actor: 'Priya Shah', summary: 'Arrived on site. Starting diagnostic.' },
  { id: '5', at: '14:05', kind: 'status' as const, actor: 'Priya Shah', summary: 'Compressor contactor suspected. Parts needed.' },
];

export const Dispatched: Story = {
  args: {
    id: 'WO-22014',
    title: 'Rooftop HVAC diagnostic — compressor contactor suspect',
    status: 'dispatched',
    priority: 'urgent',
    slaStatus: 'at-risk',
    slaDueIn: '42m',
    customer: 'Northbeam Logistics',
    address: '214 Harbor Way, Seattle, WA',
    assignee: 'Priya Shah',
    scheduledFor: '2026-04-16 13:30',
    durationMin: 120,
    category: 'HVAC',
    description:
      'Tenants on floors 3–5 report warm air for 6 hours. Unit breaker tripping on restart. VIP account — escalation path cleared with account manager.',
    timeline,
    actions: (
      <>
        <Button variant="ghost" size="sm">Hand off</Button>
        <Button variant="primary" size="sm">Log work</Button>
      </>
    ),
  },
};

export const Unassigned: Story = {
  args: {
    ...Dispatched.args,
    assignee: null,
    status: 'new',
    scheduledFor: undefined,
    timeline: timeline.slice(0, 1),
  },
};
