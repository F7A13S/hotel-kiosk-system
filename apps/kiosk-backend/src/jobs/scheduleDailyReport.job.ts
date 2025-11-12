import { CronJob } from 'cron';
import { ReportingService } from '../services/reporting.service';

export function scheduleDailyReport() {
  // Runs at 05:00 every day (server local time)
  const job = new CronJob('0 5 * * *', () => {
    const summary = ReportingService.summary();
    // Stub: email/SMS to owner would go here
    console.log('[DailyReport 05:00] summary:', JSON.stringify(summary));
  });
  job.start();
  return job;
}
