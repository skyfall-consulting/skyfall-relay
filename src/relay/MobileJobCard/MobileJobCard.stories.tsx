import type { Meta, StoryObj } from '@storybook/react-vite';
import { MobileJobCard } from './MobileJobCard';
import { Button } from '../../components/Button/Button';

const meta: Meta<typeof MobileJobCard> = {
  title: 'Field Actions/MobileJobCard',
  component: MobileJobCard,
  parameters: {
    layout: 'centered',
    viewport: { defaultViewport: 'mobile1' },
  },
  tags: ['autodocs'],
};
export default meta;

type Story = StoryObj<typeof MobileJobCard>;

export const NextStop: Story = {
  args: {
    id: 'WO-22014',
    title: 'Rooftop HVAC diagnostic',
    customer: 'Northbeam Logistics',
    address: '214 Harbor Way, Seattle, WA',
    window: '13:30 – 15:30',
    status: 'dispatched',
    priority: 'urgent',
    slaStatus: 'at-risk',
    slaDueIn: '42m',
    distance: '4.2 mi · 11 min',
    primaryAction: { label: 'Check in', onClick: () => {} },
    secondaryActions: (
      <>
        <Button variant="ghost" size="sm">Directions</Button>
        <Button variant="ghost" size="sm">Call site</Button>
      </>
    ),
  },
};

export const InProgress: Story = {
  args: {
    ...NextStop.args,
    status: 'in-progress',
    slaStatus: 'on-track',
    slaDueIn: '2h 10m',
    primaryAction: { label: 'Log work', onClick: () => {} },
  },
};

export const Completed: Story = {
  args: {
    ...NextStop.args,
    status: 'completed',
    slaStatus: 'on-track',
    slaDueIn: 'done',
    primaryAction: { label: 'View summary', onClick: () => {} },
    secondaryActions: null,
  },
};
