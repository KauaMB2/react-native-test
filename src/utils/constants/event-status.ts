import { EventStatus } from '../models/event';

export const EVENT_STATUS: Record<
  EventStatus,
  { label: string; color: string; bgColor: string }
> = {
  PLANNED: {
    label: 'Planejado',
    color: '#F59E0B',
    bgColor: '#FEF3C7',
  },
  CONFIRMED: {
    label: 'Confirmado',
    color: '#10B981',
    bgColor: '#D1FAE5',
  },
  CANCELLED: {
    label: 'Cancelado',
    color: '#EF4444',
    bgColor: '#FEE2E2',
  },
};

export const EVENT_STATUS_OPTIONS = [
  { value: 'PLANNED' as EventStatus, label: 'Planejado' },
  { value: 'CONFIRMED' as EventStatus, label: 'Confirmado' },
  { value: 'CANCELLED' as EventStatus, label: 'Cancelado' },
];

export const EVENT_STATUS_CREATE_OPTIONS = [
  { value: 'PLANNED' as EventStatus, label: 'Planejado' },
  { value: 'CONFIRMED' as EventStatus, label: 'Confirmado' },
];
