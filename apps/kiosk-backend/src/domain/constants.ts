export const ROOMS = {
  SINGLE: [101,102,103,104,105,106,107,108,109],
  DOUBLE: [110,111,112,113,114,115,116,117,118],
  ADA_SINGLE: [119],
  ADA_DOUBLE: [120],
} as const;

export type RoomType = keyof typeof ROOMS;

export const ROOM_STATUS = {
  AVAILABLE: 'AVAILABLE', // Clean
  OCCUPIED: 'OCCUPIED',
  DIRTY: 'DIRTY',
} as const;

export type RoomStatus = typeof ROOM_STATUS[keyof typeof ROOM_STATUS];
