import type { Meta, StoryObj } from '@storybook/react-vite';
import { DispatchBoard } from './DispatchBoard';
import { APPOINTMENTS, TECHNICIANS } from '../../fixtures/serviceOps';

const meta: Meta<typeof DispatchBoard> = {
  title: 'Lanes/DispatchBoard',
  component: DispatchBoard,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
};
export default meta;

type Story = StoryObj<typeof DispatchBoard>;

export const TodaysLanes: Story = {
  render: () => (
    <div style={{ minWidth: 1040 }}>
      <DispatchBoard technicians={TECHNICIANS} appointments={APPOINTMENTS} startHour={8} endHour={17} />
    </div>
  ),
};

export const OverbookedTechnician: Story = {
  render: () => (
    <div style={{ minWidth: 1040 }}>
      <DispatchBoard
        technicians={[
          { ...TECHNICIANS[0], scheduledHours: 9 },
          TECHNICIANS[1],
        ]}
        appointments={APPOINTMENTS.filter((a) => ['tech-1', 'tech-2'].includes(a.technicianId))}
        startHour={8}
        endHour={17}
      />
    </div>
  ),
};
