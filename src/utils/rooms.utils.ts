import { Room } from '../models/room.model';

export function isValidRoom(data: unknown): data is Omit<Room, 'id'> {
  if (typeof data !== 'object' || data === null) {
    return false;
  }
  const room = data as Room;

  // name: non-empty string
  if (typeof room.name !== 'string' || room.name.trim().length === 0) {
    return false;
  }

  // capacity: integer greater than 0
  if (!Number.isInteger(room.capacity) || room.capacity <= 0) {
    return false;
  }

  // floor: integer
  if (!Number.isInteger(room.floor)) {
    return false;
  }

  // equipment: array of strings
  if (
    !Array.isArray(room.equipment) ||
    !room.equipment.every((item) => typeof item === 'string')
  ) {
    return false;
  }

  return true;
}
