/**
 * Relay fixtures — service-ops mock data shared across Storybook stories.
 * Nothing here is wired to a real backend; values are tuned for visual
 * scanability (priority mixes, SLA risk spread, handoff narratives).
 */

export type Priority = 'low' | 'medium' | 'high' | 'urgent';
export type SLAStatus = 'on-track' | 'at-risk' | 'breached';
export type JobStatus =
  | 'new'
  | 'triaged'
  | 'scheduled'
  | 'dispatched'
  | 'in-progress'
  | 'on-hold'
  | 'completed'
  | 'cancelled';

export interface Technician {
  id: string;
  name: string;
  initials: string;
  skills: string[];
  region: string;
  capacityHours: number;
  scheduledHours: number;
}

export interface Customer {
  id: string;
  name: string;
  accountType: 'residential' | 'commercial' | 'enterprise';
  tier: 'standard' | 'priority' | 'vip';
  address: string;
  phone: string;
  contact: string;
}

export interface ServiceRequest {
  id: string;
  subject: string;
  description: string;
  customer: string;
  priority: Priority;
  slaStatus: SLAStatus;
  slaDueAt: string;
  channel: 'phone' | 'email' | 'portal' | 'chat' | 'sensor';
  openedAt: string;
  category: string;
}

export interface WorkOrder {
  id: string;
  title: string;
  customer: string;
  address: string;
  assignee: string | null;
  priority: Priority;
  status: JobStatus;
  slaStatus: SLAStatus;
  slaDueIn: string;
  scheduledFor: string;
  durationMin: number;
  category: string;
}

export interface Appointment {
  id: string;
  workOrderId: string;
  technicianId: string;
  startsAt: string;
  endsAt: string;
  title: string;
  address: string;
  status: JobStatus;
  priority: Priority;
}

export const TECHNICIANS: Technician[] = [
  { id: 'tech-1', name: 'Priya Shah',       initials: 'PS', skills: ['HVAC', 'Electrical'], region: 'North',  capacityHours: 8, scheduledHours: 6.5 },
  { id: 'tech-2', name: 'Marcus Lee',       initials: 'ML', skills: ['Plumbing'],           region: 'South',  capacityHours: 8, scheduledHours: 8 },
  { id: 'tech-3', name: 'Dana Okafor',      initials: 'DO', skills: ['HVAC', 'Diagnostics'], region: 'North',  capacityHours: 8, scheduledHours: 5 },
  { id: 'tech-4', name: 'Ren Takahashi',    initials: 'RT', skills: ['Electrical'],         region: 'West',   capacityHours: 8, scheduledHours: 7.5 },
];

export const CUSTOMERS: Record<string, Customer> = {
  'cust-1': {
    id: 'cust-1',
    name: 'Northbeam Logistics',
    accountType: 'enterprise',
    tier: 'vip',
    address: '214 Harbor Way, Seattle, WA',
    phone: '+1 (206) 555-0132',
    contact: 'Avery Chen — Facilities Manager',
  },
  'cust-2': {
    id: 'cust-2',
    name: 'Greenleaf Apartments',
    accountType: 'commercial',
    tier: 'priority',
    address: '88 Cedar Ave, Unit 3B, Portland, OR',
    phone: '+1 (503) 555-0199',
    contact: 'Marco Hill — Property Manager',
  },
  'cust-3': {
    id: 'cust-3',
    name: 'Lila Rosenberg',
    accountType: 'residential',
    tier: 'standard',
    address: '742 Evergreen Ter, Bellevue, WA',
    phone: '+1 (425) 555-0144',
    contact: 'Lila Rosenberg',
  },
};

export const SERVICE_REQUESTS: ServiceRequest[] = [
  {
    id: 'SR-10482',
    subject: 'Rooftop HVAC unit not cooling',
    description: 'Tenants on floors 3-5 report warm air for 6 hours. Unit breaker tripping on restart.',
    customer: 'Northbeam Logistics',
    priority: 'urgent',
    slaStatus: 'at-risk',
    slaDueAt: '2026-04-16T17:00:00Z',
    channel: 'phone',
    openedAt: '2026-04-16T08:12:00Z',
    category: 'HVAC',
  },
  {
    id: 'SR-10483',
    subject: 'Water leak under kitchen sink',
    description: 'Slow drip from hot-water supply line. Customer placed bucket; no flooding yet.',
    customer: 'Greenleaf Apartments',
    priority: 'high',
    slaStatus: 'on-track',
    slaDueAt: '2026-04-16T22:00:00Z',
    channel: 'portal',
    openedAt: '2026-04-16T10:04:00Z',
    category: 'Plumbing',
  },
  {
    id: 'SR-10484',
    subject: 'Outlet sparking in guest bedroom',
    description: 'Visible spark when plugging in lamp. Breaker held. Customer unplugged and stopped use.',
    customer: 'Lila Rosenberg',
    priority: 'high',
    slaStatus: 'on-track',
    slaDueAt: '2026-04-17T12:00:00Z',
    channel: 'chat',
    openedAt: '2026-04-16T11:30:00Z',
    category: 'Electrical',
  },
  {
    id: 'SR-10481',
    subject: 'Thermostat schedule not honored',
    description: 'Programmed overnight setback ignored. Reported by night-shift supervisor.',
    customer: 'Northbeam Logistics',
    priority: 'medium',
    slaStatus: 'breached',
    slaDueAt: '2026-04-16T09:00:00Z',
    channel: 'email',
    openedAt: '2026-04-15T18:20:00Z',
    category: 'HVAC',
  },
];

export const WORK_ORDERS: WorkOrder[] = [
  {
    id: 'WO-22014',
    title: 'Rooftop HVAC diagnostic',
    customer: 'Northbeam Logistics',
    address: '214 Harbor Way, Seattle, WA',
    assignee: 'Priya Shah',
    priority: 'urgent',
    status: 'dispatched',
    slaStatus: 'at-risk',
    slaDueIn: '42m',
    scheduledFor: '2026-04-16T13:30:00Z',
    durationMin: 120,
    category: 'HVAC',
  },
  {
    id: 'WO-22015',
    title: 'Kitchen supply-line repair',
    customer: 'Greenleaf Apartments',
    address: '88 Cedar Ave, Unit 3B, Portland, OR',
    assignee: 'Marcus Lee',
    priority: 'high',
    status: 'scheduled',
    slaStatus: 'on-track',
    slaDueIn: '5h',
    scheduledFor: '2026-04-16T15:00:00Z',
    durationMin: 60,
    category: 'Plumbing',
  },
  {
    id: 'WO-22016',
    title: 'Outlet replacement — bedroom',
    customer: 'Lila Rosenberg',
    address: '742 Evergreen Ter, Bellevue, WA',
    assignee: null,
    priority: 'high',
    status: 'new',
    slaStatus: 'on-track',
    slaDueIn: '22h',
    scheduledFor: '2026-04-17T10:00:00Z',
    durationMin: 45,
    category: 'Electrical',
  },
  {
    id: 'WO-22013',
    title: 'Thermostat schedule reprogram',
    customer: 'Northbeam Logistics',
    address: '214 Harbor Way, Seattle, WA',
    assignee: 'Dana Okafor',
    priority: 'medium',
    status: 'on-hold',
    slaStatus: 'breached',
    slaDueIn: '-3h',
    scheduledFor: '2026-04-16T09:00:00Z',
    durationMin: 30,
    category: 'HVAC',
  },
  {
    id: 'WO-22012',
    title: 'Quarterly safety inspection',
    customer: 'Greenleaf Apartments',
    address: '88 Cedar Ave, Portland, OR',
    assignee: 'Ren Takahashi',
    priority: 'low',
    status: 'completed',
    slaStatus: 'on-track',
    slaDueIn: 'done',
    scheduledFor: '2026-04-15T14:00:00Z',
    durationMin: 90,
    category: 'Compliance',
  },
];

export const APPOINTMENTS: Appointment[] = [
  { id: 'apt-1', workOrderId: 'WO-22014', technicianId: 'tech-1', startsAt: '09:00', endsAt: '11:00', title: 'HVAC diagnostic', address: 'Northbeam — Harbor Way', status: 'dispatched', priority: 'urgent' },
  { id: 'apt-2', workOrderId: 'WO-22017', technicianId: 'tech-1', startsAt: '11:30', endsAt: '12:30', title: 'Filter swap',      address: 'Greenleaf — Cedar Ave',  status: 'scheduled',   priority: 'low' },
  { id: 'apt-3', workOrderId: 'WO-22015', technicianId: 'tech-2', startsAt: '08:30', endsAt: '09:30', title: 'Supply-line repair', address: 'Greenleaf — Cedar Ave',  status: 'in-progress', priority: 'high' },
  { id: 'apt-4', workOrderId: 'WO-22018', technicianId: 'tech-2', startsAt: '10:00', endsAt: '12:00', title: 'Drain clearance',  address: 'Riverside Towers',       status: 'scheduled',   priority: 'medium' },
  { id: 'apt-5', workOrderId: 'WO-22013', technicianId: 'tech-3', startsAt: '09:00', endsAt: '09:30', title: 'Thermostat',       address: 'Northbeam — Harbor Way', status: 'on-hold',     priority: 'medium' },
  { id: 'apt-6', workOrderId: 'WO-22019', technicianId: 'tech-3', startsAt: '13:00', endsAt: '14:00', title: 'Follow-up visit',  address: 'Northbeam — Harbor Way', status: 'scheduled',   priority: 'medium' },
  { id: 'apt-7', workOrderId: 'WO-22020', technicianId: 'tech-4', startsAt: '08:00', endsAt: '09:30', title: 'Panel inspection', address: 'Downtown Retail Co.',    status: 'completed',   priority: 'low' },
  { id: 'apt-8', workOrderId: 'WO-22016', technicianId: 'tech-4', startsAt: '10:00', endsAt: '10:45', title: 'Outlet replace',   address: 'Rosenberg residence',    status: 'dispatched',  priority: 'high' },
];
