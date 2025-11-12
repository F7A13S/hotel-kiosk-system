import { ROOMS, ROOM_STATUS, type RoomType } from '../domain/constants';

// Literal-union of all valid room numbers (101..120)
type RoomNumber = (typeof ROOMS)[keyof typeof ROOMS][number];

type Reservation = {
  id: string;
  lastName: string;
  checkIn: string;   // YYYY-MM-DD
  checkOut: string;  // YYYY-MM-DD
  type: RoomType;
};

type RoomRec = {
  number: RoomNumber;                          // strictly a valid room
  status: keyof typeof ROOM_STATUS;            // AVAILABLE | OCCUPIED | DIRTY
};

// ---- seed data (dev/demo) ----
const rooms: RoomRec[] = [
  ...ROOMS.SINGLE.map(n => ({ number: n, status: 'AVAILABLE' as const })),
  ...ROOMS.DOUBLE.map(n => ({ number: n, status: 'AVAILABLE' as const })),
  ...ROOMS.ADA_SINGLE.map(n => ({ number: n, status: 'AVAILABLE' as const })),
  ...ROOMS.ADA_DOUBLE.map(n => ({ number: n, status: 'AVAILABLE' as const })),
];

const reservations: Reservation[] = [
  // demo reservation matching our FE defaults
  { id: 'R1', lastName: 'Sethi', checkIn: '2025-10-17', checkOut: '2025-10-19', type: 'DOUBLE' },
];

const stays = new Map<string, { reservationId: string; roomNumber?: RoomNumber }>();

export const PMS = {
  // Lookup by last name + check-in date
  lookupByLastName(lastName: string, checkIn: string) {
    const r = reservations.find(
      x => x.lastName.toLowerCase() === lastName.toLowerCase() && x.checkIn === checkIn
    );
    return r ?? null;
  },

  // All AVAILABLE (Clean) rooms of a given type, sorted by room #
  availableByType(type: RoomType) {
    const set = new Set<RoomNumber>(ROOMS[type]);
    return rooms
      .filter(r => set.has(r.number) && r.status === 'AVAILABLE')
      .sort((a, b) => a.number - (b.number as number));
  },

  // Atomic assignment: flips room to OCCUPIED and creates a stay
  assign(reservationId: string, roomNumber: RoomNumber) {
    const room = rooms.find(r => r.number === roomNumber);
    if (!room || room.status !== 'AVAILABLE') return { ok: false as const };

    room.status = 'OCCUPIED';
    const stayId = `S-${reservationId}`;
    stays.set(stayId, { reservationId, roomNumber });
    return { ok: true as const, stayId };
  },

  // Checkout: flips room back to AVAILABLE and clears stay
  checkout(stayId: string) {
    const stay = stays.get(stayId);
    if (!stay) return { ok: false as const };

    const room = rooms.find(r => r.number === stay.roomNumber);
    if (room) room.status = 'AVAILABLE';

    stays.delete(stayId);
    return { ok: true as const };
  },

  // Debug helpers (optional)
  _debug: {
    rooms: () => rooms.map(r => ({ ...r })),
    stays: () => Array.from(stays.entries()),
  },
};

export type { RoomNumber, Reservation };
