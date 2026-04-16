import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { CustomerContextDrawer } from './CustomerContextDrawer';
import { Button } from '../../components/Button/Button';
import { CUSTOMERS } from '../../fixtures/serviceOps';

const meta: Meta<typeof CustomerContextDrawer> = {
  title: 'Service Records/CustomerContextDrawer',
  component: CustomerContextDrawer,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
};
export default meta;

type Story = StoryObj<typeof CustomerContextDrawer>;

const assets = [
  { id: 'a1', label: 'Rooftop HVAC — Unit A', meta: 'Serial RTU-4430 · 8 yr',  status: 'warn' as const },
  { id: 'a2', label: 'Rooftop HVAC — Unit B', meta: 'Serial RTU-4431 · 2 yr',  status: 'ok' as const },
  { id: 'a3', label: 'Primary breaker panel', meta: 'Serial PNL-221 · 12 yr',  status: 'alert' as const },
];

const recent = [
  { id: 'WO-21988', subject: 'Coolant top-up',         closedAt: '3 weeks ago', outcome: 'Resolved' },
  { id: 'WO-21902', subject: 'Thermostat recalibrate', closedAt: '2 months ago', outcome: 'Resolved' },
  { id: 'WO-21804', subject: 'Filter replacement',     closedAt: '3 months ago', outcome: 'Completed' },
];

export const EnterpriseVIP: Story = {
  render: () => {
    const [open, setOpen] = useState(true);
    const c = CUSTOMERS['cust-1'];
    return (
      <>
        <Button onClick={() => setOpen(true)}>Open context</Button>
        <CustomerContextDrawer
          open={open}
          onClose={() => setOpen(false)}
          name={c.name}
          accountType="Enterprise account"
          tier="vip"
          address={c.address}
          contact={c.contact}
          phone={c.phone}
          email="facilities@northbeam.io"
          assets={assets}
          recent={recent}
          notes="VIP contract — SLA 4h, escalation path through account manager. Keep site key at front desk."
          footer={
            <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
              <Button variant="ghost" onClick={() => setOpen(false)}>Close</Button>
              <Button variant="primary">Open account</Button>
            </div>
          }
        />
      </>
    );
  },
};

export const Residential: Story = {
  render: () => {
    const [open, setOpen] = useState(true);
    const c = CUSTOMERS['cust-3'];
    return (
      <>
        <Button onClick={() => setOpen(true)}>Open context</Button>
        <CustomerContextDrawer
          open={open}
          onClose={() => setOpen(false)}
          name={c.name}
          accountType="Residential"
          tier="standard"
          address={c.address}
          contact={c.contact}
          phone={c.phone}
          email="lila@example.com"
          assets={[{ id: 'h1', label: 'Panel — master bedroom', meta: '20 A', status: 'alert' }]}
          recent={recent.slice(0, 1)}
        />
      </>
    );
  },
};
