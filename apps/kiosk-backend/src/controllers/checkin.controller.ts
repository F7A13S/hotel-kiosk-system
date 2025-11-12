import type { Request, Response } from 'express';
import { PMS } from '../services/pms.service';
import { allocateFirstAvailable } from '../services/allocation.service';
import type { RoomType } from '../domain/constants';
import { CFG } from '../config/env';
import { Fees } from '../services/fees.service';

export class CheckinController {
  // POST /api/lookup  { lastName, checkIn }
  lookup = async (req: Request, res: Response) => {
    const { lastName, checkIn } = req.body as { lastName?: string; checkIn?: string };
    if (!lastName || !checkIn) return res.status(400).json({ error: 'lastName and checkIn required' });

    const r = PMS.lookupByLastName(lastName, checkIn);
    if (!r) return res.status(404).json({ error: 'Reservation not found' });

    return res.json({
      reservationId: r.id,
      lastName: r.lastName,
      dates: { checkIn: r.checkIn, checkOut: r.checkOut },
      type: r.type,
    });
  };

  // POST /api/id-verify  { ... }  (FE does OCR/face; BE acknowledges)
  idVerify = async (_req: Request, res: Response) => {
    return res.json({ verified: true });
  };

  // POST /api/authorize  {}  ($40 deposit authorization)
  authorize = async (_req: Request, res: Response) => {
    return res.json({ authorized: true, deposit: Fees.deposit(), times: CFG.TIMES });
  };

  // POST /api/assign  { reservationId, type }
  assign = async (req: Request, res: Response) => {
    const { reservationId, type } = req.body as { reservationId?: string; type?: RoomType };
    if (!reservationId || !type) return res.status(400).json({ error: 'reservationId and type required' });

    const roomNumber = allocateFirstAvailable(type);
    if (!roomNumber) return res.status(409).json({ error: 'No rooms of this type available' });

    const result = PMS.assign(reservationId, roomNumber);
    if (!result.ok) return res.status(409).json({ error: 'Room just taken, please retry' });

    return res.json({ stayId: result.stayId, roomNumber });
  };
}
