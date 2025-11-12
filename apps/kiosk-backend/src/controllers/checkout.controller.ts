import type { Request, Response } from 'express';
import { PMS } from '../services/pms.service';

/**
 * Guest completes checkout from the link.
 * Body: { stayId: string }
 */
export class CheckoutController {
  checkout = async (req: Request, res: Response) => {
    const { stayId } = req.body ?? {};
    if (!stayId) return res.status(400).json({ error: 'stayId required' });

    const result = PMS.checkout(stayId);
    if (!result.ok) return res.status(404).json({ error: 'Stay not found' });

    return res.json({ checkedOut: true, stayId });
  };
}
