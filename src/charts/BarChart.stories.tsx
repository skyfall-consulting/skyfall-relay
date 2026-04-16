import type { Meta, StoryObj } from '@storybook/react-vite';
import { BarChart } from './BarChart';

const meta: Meta<typeof BarChart> = {
  title: 'Charts/BarChart',
  component: BarChart,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof BarChart>;

const jobsByCategory = [
  { category: 'HVAC', jobs: 64 },
  { category: 'Plumbing', jobs: 48 },
  { category: 'Electrical', jobs: 37 },
  { category: 'Compliance', jobs: 22 },
  { category: 'Network', jobs: 14 },
];

export const Default: Story = {
  args: {
    title: 'Jobs closed by category',
    subtitle: 'Last 30 days',
    data: jobsByCategory,
    xKey: 'category',
    series: [{ dataKey: 'jobs', label: 'Jobs' }],
    style: { maxWidth: 720 },
  },
};

export const Horizontal: Story = {
  args: {
    title: 'SLA breaches by region',
    subtitle: 'Last 30 days',
    data: [
      { name: 'North',  breaches: 18 },
      { name: 'South',  breaches: 14 },
      { name: 'West',   breaches: 9 },
      { name: 'East',   breaches: 6 },
      { name: 'Central', breaches: 3 },
    ],
    xKey: 'name',
    series: [{ dataKey: 'breaches', label: 'Breaches' }],
    horizontal: true,
    style: { maxWidth: 720 },
  },
};

export const Empty: Story = {
  args: {
    title: 'Jobs by category',
    data: [],
    xKey: 'category',
    series: [{ dataKey: 'jobs' }],
    style: { maxWidth: 720 },
  },
};
