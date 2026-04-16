import type { Meta, StoryObj } from '@storybook/react-vite';
import { ExceptionDashboardPanel } from './ExceptionDashboardPanel';
import { Button } from '../../components/Button/Button';

const meta: Meta<typeof ExceptionDashboardPanel> = {
  title: 'Command Panels/ExceptionDashboardPanel',
  component: ExceptionDashboardPanel,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
};
export default meta;

type Story = StoryObj<typeof ExceptionDashboardPanel>;

export const BusyMorning: Story = {
  args: {
    title: 'Exceptions · Today',
    counters: [
      { label: 'Breached',  value: 3, tone: 'critical' },
      { label: 'At risk',   value: 7, tone: 'warn' },
      { label: 'Unassigned', value: 4, tone: 'info' },
      { label: 'On hold',   value: 2, tone: 'neutral' },
    ],
    items: [
      {
        id: 'e1',
        severity: 'critical',
        title: 'SLA breached — WO-22013 Thermostat schedule',
        detail: 'Due 3h ago. Customer: Northbeam Logistics (VIP).',
        since: '3h ago',
        owner: 'Dana Okafor',
        onSelect: () => {},
      },
      {
        id: 'e2',
        severity: 'critical',
        title: 'Technician overbooked — Marcus Lee',
        detail: '8.5 hrs scheduled against 8 hr capacity. Two stops at risk.',
        since: '12m ago',
        owner: 'Dispatch',
        onSelect: () => {},
      },
      {
        id: 'e3',
        severity: 'warn',
        title: 'WO-22014 at risk — HVAC diagnostic',
        detail: 'Parts confirmation pending from supplier. 42m to SLA.',
        since: '28m ago',
        owner: 'Priya Shah',
        onSelect: () => {},
      },
      {
        id: 'e4',
        severity: 'info',
        title: '4 unassigned work orders in Electrical queue',
        detail: 'Oldest is 2h 14m without triage.',
        since: '2h ago',
        onSelect: () => {},
      },
    ],
    actions: (
      <>
        <Button variant="ghost" size="sm">Filter</Button>
        <Button variant="primary" size="sm">Triage all</Button>
      </>
    ),
  },
};

export const Empty: Story = {
  args: {
    title: 'Exceptions · Today',
    counters: [
      { label: 'Breached', value: 0, tone: 'critical' },
      { label: 'At risk',  value: 0, tone: 'warn' },
    ],
    items: [],
    emptyMessage: 'All systems nominal. Queues on track.',
  },
};
