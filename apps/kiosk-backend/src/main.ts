import express from 'express';
import cors from 'cors';

import { registerRoutes as registerHealth } from './routes/health.route';
import { registerCheckin } from './routes/checkin.route';
import { registerKeys } from './routes/keys.route';
import { registerMessaging } from './routes/messaging.route';
import { registerCheckout } from './routes/checkout.route';
import { registerReporting } from './routes/reporting.route';

import { scheduleDailyReport } from './jobs/scheduleDailyReport.job';
import { startOverstayTicker } from './jobs/overstayTicker.job';

const app = express();
app.use(cors());
app.use(express.json());

registerHealth(app);
registerCheckin(app);
registerKeys(app);
registerMessaging(app);
registerCheckout(app);
registerReporting(app);     // ← add

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`backend up on :${port}`);
  // Start cron jobs after server starts
  scheduleDailyReport();
  startOverstayTicker();
});
