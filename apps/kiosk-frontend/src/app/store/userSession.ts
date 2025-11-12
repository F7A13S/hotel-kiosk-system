// Lightweight in-memory session (no external deps).
// Pages already pass state via react-router; this just keeps a copy for convenience.

export type RoomType = 'SINGLE' | 'DOUBLE' | 'ADA_SINGLE' | 'ADA_DOUBLE';

export type SessionReservation = {
  reservationId: string;
  lastName: string;
  dates: { checkIn: string; checkOut: string };
  type: RoomType;
};

type SessionState = {
  reservation?: SessionReservation;
  selectedType?: RoomType;
  stayId?: string;
  roomNumber?: number;
};

type Listener = (s: Readonly<SessionState>) => void;

class SessionStore {
  private state: SessionState = {};
  private listeners = new Set<Listener>();

  get(): Readonly<SessionState> { return this.state; }

  set(patch: Partial<SessionState>) {
    this.state = { ...this.state, ...patch };
    this.listeners.forEach(l => l(this.get()));
  }

  clear() {
    this.state = {};
    this.listeners.forEach(l => l(this.get()));
  }

  subscribe(fn: Listener) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }
}

export const userSession = new SessionStore();
