export const FEES = {
  deposit: 40,        // refundable
  earlyPerHour: 5,    // before 1:00 PM
  overstayPerHour: 10 // after 11:00 AM
} as const;

export const POLICY_COPY = {
  deposit: 'A refundable $40 deposit will be authorized and returned at checkout.',
  early: 'Early check-in is $5 per hour before 1:00 PM.',
  late: 'If not checked out by 11:00 AM, $10 per additional hour applies.',
  ageId: 'Minimum age 21. Accepted IDs: Driver’s License or Passport. No cash payments.',
  access: 'Digital keys (BLE/NFC) are valid from check-in to check-out and can be shared with up to 2 devices.',
};
