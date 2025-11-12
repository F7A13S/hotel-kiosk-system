import type { RoomType } from '../domain/constants';
import { PMS } from './pms.service';

// Returns lowest-numbered AVAILABLE room of the requested type, or null
export function allocateFirstAvailable(type: RoomType) {
  const candidates = PMS.availableByType(type);
  if (!candidates.length) return null;
  return candidates[0].number;
}
