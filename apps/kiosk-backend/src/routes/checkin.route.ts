import type { Express } from 'express';
import { CheckinController } from '../controllers/checkin.controller';

export const registerCheckin = (app: Express) => {
  const c = new CheckinController();
  app.post('/api/lookup', c.lookup);
  app.post('/api/id-verify', c.idVerify);
  app.post('/api/authorize', c.authorize);
  app.post('/api/assign', c.assign);
};
