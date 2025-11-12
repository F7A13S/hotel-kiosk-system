export const CFG = {
  TIMES: {
    CHECKIN: '13:00',   // 1:00 PM
    CHECKOUT: '11:00',  // 11:00 AM
  },
  FEES: {
    DEPOSIT: 40,           // $40 refundable
    EARLY_PER_HOUR: 5,     // $5/hr before 1 PM
    OVERSTAY_PER_HOUR: 10, // $10/hr after 11 AM
  },
  DEVICES_PER_ROOM: 2,     // max key-sharing devices per room
} as const;
