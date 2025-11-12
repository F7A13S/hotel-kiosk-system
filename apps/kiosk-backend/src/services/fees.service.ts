import { CFG } from '../config/env';

function hhmmToMinutes(hhmm: string) {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

const CHECKIN_MIN  = hhmmToMinutes(CFG.TIMES.CHECKIN);   // 13:00 -> 780
const CHECKOUT_MIN = hhmmToMinutes(CFG.TIMES.CHECKOUT);  // 11:00 -> 660

export const Fees = {
  deposit() {
    return CFG.FEES.DEPOSIT;
  },

  // Before 13:00 → $5 per starting hour (ceil)
  earlyCheckinHours(nowHHmm: string) {
    const now = hhmmToMinutes(nowHHmm);
    if (now >= CHECKIN_MIN) return 0;
    const diff = CHECKIN_MIN - now;
    return Math.ceil(diff / 60);
  },

  // After 11:00 → $10 per elapsed hour (floor)
  overstayHours(nowHHmm: string) {
    const now = hhmmToMinutes(nowHHmm);
    if (now <= CHECKOUT_MIN) return 0;
    const diff = now - CHECKOUT_MIN;
    return Math.floor(diff / 60);
  },

  earlyCheckinAmount(nowHHmm: string) {
    return this.earlyCheckinHours(nowHHmm) * CFG.FEES.EARLY_PER_HOUR;
  },

  overstayAmount(nowHHmm: string) {
    return this.overstayHours(nowHHmm) * CFG.FEES.OVERSTAY_PER_HOUR;
  },
};
