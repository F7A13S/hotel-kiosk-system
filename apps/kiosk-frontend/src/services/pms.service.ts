import { post } from './apiClient';

export type Reservation = {
  reservationId: string;
  lastName: string;
  dates: { checkIn: string; checkOut: string };
  type: 'SINGLE' | 'DOUBLE' | 'ADA_SINGLE' | 'ADA_DOUBLE';
};

export const pms = {
  lookup(lastName: string, checkIn: string) {
    return post<Reservation>('/api/lookup', { lastName, checkIn });
  },
  assign(reservationId: string, type: Reservation['type']) {
    return post<{ stayId: string; roomNumber: number }>('/api/assign', { reservationId, type });
  },
  checkout(stayId: string) {
    return post<{ checkedOut: true; stayId: string }>('/api/checkout', { stayId });
  }
};
