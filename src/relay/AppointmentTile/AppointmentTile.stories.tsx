import type { Meta, StoryObj } from '@storybook/react-vite';
import { AppointmentTile } from './AppointmentTile';

const meta: Meta<typeof AppointmentTile> = {
  title: 'Lanes/AppointmentTile',
  component: AppointmentTile,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
};
export default meta;

type Story = StoryObj<typeof AppointmentTile>;

export const Scheduled: Story = {
  args: {
    workOrderId: 'WO-22015',
    title: 'Kitchen supply-line repair',
    location: 'Greenleaf — Cedar Ave',
    window: '15:00–16:00',
    status: 'scheduled',
    priority: 'high',
  },
};

export const InProgress: Story = {
  args: {
    workOrderId: 'WO-22014',
    title: 'HVAC rooftop diagnostic',
    location: 'Northbeam — Harbor Way',
    window: '13:30–15:30',
    status: 'in-progress',
    priority: 'urgent',
  },
};

export const OnHold: Story = {
  args: {
    workOrderId: 'WO-22013',
    title: 'Thermostat reprogram',
    location: 'Northbeam — Harbor Way',
    window: '09:00–09:30',
    status: 'on-hold',
    priority: 'medium',
  },
};

export const Completed: Story = {
  args: {
    workOrderId: 'WO-22012',
    title: 'Quarterly safety inspection',
    location: 'Greenleaf — Cedar Ave',
    window: '14:00–15:30',
    status: 'completed',
    priority: 'low',
  },
};

export const Grid: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 260px)', gap: 12 }}>
      <AppointmentTile workOrderId="WO-22014" title="HVAC diagnostic" location="Northbeam" window="13:30–15:30" status="in-progress" priority="urgent" />
      <AppointmentTile workOrderId="WO-22015" title="Supply-line repair" location="Greenleaf" window="15:00–16:00" status="scheduled" priority="high" />
      <AppointmentTile workOrderId="WO-22013" title="Thermostat" location="Northbeam" window="09:00–09:30" status="on-hold" priority="medium" />
      <AppointmentTile workOrderId="WO-22012" title="Safety inspection" location="Greenleaf" window="14:00–15:30" status="completed" priority="low" />
    </div>
  ),
};
