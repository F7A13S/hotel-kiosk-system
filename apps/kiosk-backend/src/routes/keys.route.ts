import type { Express } from 'express';
import { KeysController } from '../controllers/keys.controller';

export const registerKeys = (app: Express) => {
  const c = new KeysController();
  app.post('/api/keys/issue', c.issue);
  app.post('/api/keys/revoke', c.revoke);
};
