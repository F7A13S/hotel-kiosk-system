import { post } from './apiClient';

export const messaging = {
  sendCheckin(toEmail: string, toPhone: string, roomNumber: number, keyLink: string) {
    return post<{ sent: boolean }>('/api/notify/checkin', { toEmail, toPhone, roomNumber, keyLink });
  },
  sendCheckoutReminder(toPhone: string, link: string) {
    return post<{ called: boolean }>('/api/notify/checkoutReminder', { toPhone, link });
  }
};
