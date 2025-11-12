import type { Request, Response } from 'express';

/**
 * Stub message sender for MVP.
 * - sendCheckin: Email/SMS with key link + room info
 * - checkoutReminder: 10:00 AM phone call link
 */
export class MessagingController {
  // POST /api/notify/checkin  { toEmail, toPhone, roomNumber, keyLink }
  sendCheckin = async (req: Request, res: Response) => {
    const { toEmail, toPhone, roomNumber, keyLink } = req.body ?? {};
    if (!toEmail || !toPhone || !roomNumber || !keyLink) {
      return res.status(400).json({ error: 'toEmail, toPhone, roomNumber, keyLink required' });
    }
    // Stub: echo back as if sent
    return res.json({ sent: true, toEmail, toPhone, roomNumber, keyLink });
  };

  // POST /api/notify/checkoutReminder  { toPhone, link }
  checkoutReminder = async (req: Request, res: Response) => {
    const { toPhone, link } = req.body ?? {};
    if (!toPhone || !link) return res.status(400).json({ error: 'toPhone and link required' });
    // Stub: echo back as if call scheduled/placed
    return res.json({ called: true, toPhone, link });
  };
}
