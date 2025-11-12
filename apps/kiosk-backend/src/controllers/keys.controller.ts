import type { Request, Response } from 'express';
import { CFG } from '../config/env';

export class KeysController {
  // POST /api/keys/issue  { stayId, roomNumber, validFrom, validTo }
  issue = async (req: Request, res: Response) => {
    const { stayId, roomNumber, validFrom, validTo } = req.body ?? {};
    if (!stayId || !roomNumber || !validFrom || !validTo) {
      return res.status(400).json({ error: 'stayId, roomNumber, validFrom, validTo required' });
    }
    return res.json({
      keyId: `K-${stayId}`,
      mobileLink: `https://keys.example/${stayId}`,
      roomNumber,
      validFrom,
      validTo,
      maxDevices: CFG.DEVICES_PER_ROOM,
      method: ['BLE', 'NFC'],
    });
  };

  // POST /api/keys/revoke  { keyId }
  revoke = async (req: Request, res: Response) => {
    const { keyId } = req.body ?? {};
    if (!keyId) return res.status(400).json({ error: 'keyId required' });
    return res.json({ revoked: true, keyId });
  };
}
