import type { Express } from 'express';

export const registerRoutes = (app: Express) => {
  app.get('/health', (_req, res) => {
    res.json({ ok: true, service: 'kiosk-backend' });
  });
};
