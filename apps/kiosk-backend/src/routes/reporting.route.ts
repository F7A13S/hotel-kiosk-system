import type { Express } from 'express';
import { ReportingController } from '../controllers/reporting.controller';

export const registerReporting = (app: Express) => {
  const c = new ReportingController();
  app.get('/api/report/summary', c.summary);
};
