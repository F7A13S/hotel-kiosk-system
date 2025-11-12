import { CronJob } from 'cron';
import { PMS } from '../services/pms.service';

// tracks the last processed hour for the current date to avoid double-charges
let lastProcessedKey: string | null = null; // e.g., '2025-10-17@14'

function nowKey(d = new Date()) {
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth()+1).padStart(2,'0');
  const dd = String(d.getDate()).padStart(2,'0');
  const hh = String(d.getHours()).padStart(2,'0');
  return `${yyyy}-${mm}-${dd}@${hh}`;
}

export function startOverstayTicker() {
  // Run at minute 0 every hour
  const job = new CronJob('0 * * * *', () => {
    const d = new Date();
    const hour = d.getHours(); // 0..23
    const key = nowKey(d);

    // Reset once per hour & process only once
    if (lastProcessedKey === key) return;
    lastProcessedKey = key;

    // After 11:00 only
    if (hour < 11) return;

    const activeStays = PMS._debug.stays().length;
    if (activeStays === 0) return;

    // Stub: charge $10 per active stay for this hour
    const amount = 10 * activeStays;
    console.log(`[Overstay ${key}] Charging $10 x ${activeStays} stays = $${amount}`);
    // Real impl would call payments.capture or create invoices per stay
  });

  job.start();
  return job;
}
