import type { Express } from 'express';
import { MessagingController } from '../controllers/messaging.controller';

export const registerMessaging = (app: Express) => {
  const c = new MessagingController();
  app.post('/api/notify/checkin', c.sendCheckin);
  app.post('/api/notify/checkoutReminder', c.checkoutReminder);
};
