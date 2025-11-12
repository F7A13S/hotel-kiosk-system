import type { Request, Response } from 'express';
import { ReportingService } from '../services/reporting.service';

export class ReportingController {
  // GET /api/report/summary
  summary = async (_req: Request, res: Response) => {
    const data = ReportingService.summary();
    res.json(data);
  };
}
