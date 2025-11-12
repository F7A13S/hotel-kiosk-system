import { PMS } from './pms.service';
import { ROOMS } from '../domain/constants';

function typeOfRoom(roomNumber: number) {
  if (ROOMS.SINGLE.includes(roomNumber as any)) return 'SINGLE';
  if (ROOMS.DOUBLE.includes(roomNumber as any)) return 'DOUBLE';
  if (ROOMS.ADA_SINGLE.includes(roomNumber as any)) return 'ADA_SINGLE';
  if (ROOMS.ADA_DOUBLE.includes(roomNumber as any)) return 'ADA_DOUBLE';
  return 'UNKNOWN';
}

export type ReportSummary = {
  timestamp: string;
  rooms: {
    total: number;
    available: number;
    occupied: number;
    dirty: number;
    byType: Record<'SINGLE'|'DOUBLE'|'ADA_SINGLE'|'ADA_DOUBLE', {
      total: number; available: number; occupied: number; dirty: number;
    }>;
  };
  stays: {
    active: number;
  };
};

export const ReportingService = {
  summary(): ReportSummary {
    const rooms = PMS._debug.rooms();
    const stays = PMS._debug.stays();

    const base = { total: 0, available: 0, occupied: 0, dirty: 0 };
    const byType: ReportSummary['rooms']['byType'] = {
      SINGLE: { ...base }, DOUBLE: { ...base }, ADA_SINGLE: { ...base }, ADA_DOUBLE: { ...base }
    };

    let available = 0, occupied = 0, dirty = 0;

    for (const r of rooms) {
      const t = typeOfRoom(r.number) as keyof typeof byType;
      if (t in byType) {
        byType[t].total++;
        if (r.status === 'AVAILABLE') { byType[t].available++; available++; }
        else if (r.status === 'OCCUPIED') { byType[t].occupied++; occupied++; }
        else if (r.status === 'DIRTY') { byType[t].dirty++; dirty++; }
      }
    }

    return {
      timestamp: new Date().toISOString(),
      rooms: {
        total: rooms.length,
        available, occupied, dirty,
        byType
      },
      stays: {
        active: stays.length
      }
    };
  }
};
