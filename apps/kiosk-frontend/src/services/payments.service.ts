import { post } from './apiClient';

export const payments = {
  authorize() {
    return post<{ authorized: boolean; deposit: number; times: { CHECKIN: string; CHECKOUT: string } }>(
      '/api/authorize',
      {}
    );
  }
};
