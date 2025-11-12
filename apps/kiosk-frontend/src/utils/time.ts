export const CHECKIN_TIME = '13:00';   // 1:00 PM
export const CHECKOUT_TIME = '11:00';  // 11:00 AM

export function hhmmToMinutes(hhmm: string) {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

export function nowHHMM() {
  const d = new Date();
  const h = String(d.getHours()).padStart(2,'0');
  const m = String(d.getMinutes()).padStart(2,'0');
  return `${h}:${m}`;
}

export function isBeforeCheckin(hhmm: string = nowHHMM()) {
  return hhmmToMinutes(hhmm) < hhmmToMinutes(CHECKIN_TIME);
}

export function isAfterCheckout(hhmm: string = nowHHMM()) {
  return hhmmToMinutes(hhmm) > hhmmToMinutes(CHECKOUT_TIME);
}
