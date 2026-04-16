import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '../../utils/cn';
import { AppointmentTile, type AppointmentTileProps } from '../AppointmentTile/AppointmentTile';
import styles from './DispatchBoard.module.css';

export interface DispatchTechnician {
  id: string;
  name: string;
  initials: string;
  region?: string;
  capacityHours: number;
  scheduledHours: number;
}

export interface DispatchAppointment {
  id: string;
  technicianId: string;
  /** Start in HH:MM (24h) — drives column positioning. */
  startsAt: string;
  /** End in HH:MM (24h). */
  endsAt: string;
  title: string;
  location: string;
  workOrderId: string;
  priority: AppointmentTileProps['priority'];
  status: AppointmentTileProps['status'];
}

export interface DispatchBoardProps extends HTMLAttributes<HTMLDivElement> {
  technicians: DispatchTechnician[];
  appointments: DispatchAppointment[];
  /** First hour column, inclusive. Defaults to 8. */
  startHour?: number;
  /** Last hour column, exclusive. Defaults to 18. */
  endHour?: number;
}

/**
 * DispatchBoard — per-technician timeline lane board.
 *
 * Left rail: technicians with capacity. Main grid: hour columns with
 * absolute-positioned AppointmentTiles. Scannable at a glance; dense
 * enough to fit a full dispatch day on one screen.
 */
export const DispatchBoard = forwardRef<HTMLDivElement, DispatchBoardProps>(
  ({ technicians, appointments, startHour = 8, endHour = 18, className, ...rest }, ref) => {
    const hours = Array.from({ length: endHour - startHour }, (_, i) => startHour + i);

    return (
      <div
        ref={ref}
        className={cn(styles.board, className)}
        role="grid"
        aria-label="Dispatch board"
        {...rest}
      >
        {/* Header row */}
        <div className={styles.headerRail} />
        <div className={styles.headerTrack}>
          {hours.map((h) => (
            <div key={h} className={styles.hourCell}>
              <span className={styles.hourLabel}>{formatHour(h)}</span>
            </div>
          ))}
        </div>

        {/* Technician rows */}
        {technicians.map((tech) => {
          const techAppointments = appointments.filter((a) => a.technicianId === tech.id);
          const utilization = Math.round((tech.scheduledHours / tech.capacityHours) * 100);
          const overbooked = utilization > 100;
          return (
            <div key={tech.id} className={styles.row} role="row">
              <div className={styles.rail} role="rowheader">
                <span className={styles.avatar} aria-hidden>{tech.initials}</span>
                <div className={styles.railText}>
                  <span className={styles.techName}>{tech.name}</span>
                  {tech.region && <span className={styles.techRegion}>{tech.region}</span>}
                </div>
                <div
                  className={cn(styles.capacity, overbooked && styles.capacityOver)}
                  title={`${tech.scheduledHours} / ${tech.capacityHours} h`}
                >
                  <div className={styles.capacityBar}>
                    <div
                      className={styles.capacityFill}
                      style={{ width: `${Math.min(utilization, 100)}%` }}
                    />
                  </div>
                  <span className={styles.capacityLabel}>{utilization}%</span>
                </div>
              </div>

              <div className={styles.track}>
                {hours.map((h, i) => (
                  <div
                    key={h}
                    className={cn(styles.trackCell, i === hours.length - 1 && styles.trackCellLast)}
                    aria-hidden
                  />
                ))}

                {techAppointments.map((apt) => {
                  const { left, width } = positionFor(apt.startsAt, apt.endsAt, startHour, endHour);
                  return (
                    <div
                      key={apt.id}
                      className={styles.tileWrap}
                      style={{ left: `${left}%`, width: `${width}%` }}
                    >
                      <AppointmentTile
                        compact
                        draggable
                        workOrderId={apt.workOrderId}
                        title={apt.title}
                        location={apt.location}
                        window={`${apt.startsAt}–${apt.endsAt}`}
                        status={apt.status}
                        priority={apt.priority}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    );
  }
);

DispatchBoard.displayName = 'DispatchBoard';

function formatHour(h: number) {
  const suffix = h >= 12 ? 'PM' : 'AM';
  const display = ((h + 11) % 12) + 1;
  return `${display} ${suffix}`;
}

function toMinutes(hhmm: string) {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + (m || 0);
}

function positionFor(start: string, end: string, startHour: number, endHour: number) {
  const totalMin = (endHour - startHour) * 60;
  const startMin = toMinutes(start) - startHour * 60;
  const endMin = toMinutes(end) - startHour * 60;
  const left = Math.max(0, (startMin / totalMin) * 100);
  const width = Math.max(4, ((endMin - startMin) / totalMin) * 100);
  return { left, width };
}
