import { NewRoomDTO, Room, RoomDTO } from '../models/room.model';

export interface RoomFilters {
  minCapacity?: number;
  equipment?: string;
  floor?: number;
  name?: string;
}

export function isValidRoom(data: unknown): data is NewRoomDTO {
  if (typeof data !== 'object' || data === null) {
    return false;
  }
  const room = data as NewRoomDTO;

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

/**
 * Returns true if the data is a full room with its id (used for the update)
 */
export function isValidRoomDTO(data: unknown): data is RoomDTO {
  return isValidRoom(data) && Number.isInteger((data as RoomDTO).id);
}

/**
 * Returns true if the value is a string that contains an integer, like "10"
 */
function isIntegerString(value: unknown): value is string {
  return (
    typeof value === 'string' &&
    value.trim().length > 0 &&
    Number.isInteger(Number(value))
  );
}

/**
 * Reads the search filters from the query string.
 * Returns null if a filter is invalid.
 */
export function parseRoomFilters(
  query: Record<string, unknown>,
): RoomFilters | null {
  const filters: RoomFilters = {};

  if (query.minCapacity !== undefined) {
    if (!isIntegerString(query.minCapacity)) {
      return null;
    }
    filters.minCapacity = Number(query.minCapacity);
  }

  if (query.floor !== undefined) {
    if (!isIntegerString(query.floor)) {
      return null;
    }
    filters.floor = Number(query.floor);
  }

  if (query.equipment !== undefined) {
    if (typeof query.equipment !== 'string') {
      return null;
    }
    filters.equipment = query.equipment;
  }

  if (query.name !== undefined) {
    if (typeof query.name !== 'string') {
      return null;
    }
    filters.name = query.name;
  }

  return filters;
}

/**
 * Returns the rooms that match all the given filters
 */
export function filterRooms(rooms: Room[], filters: RoomFilters): Room[] {
  return rooms.filter(
    (room) =>
      (filters.minCapacity === undefined ||
        room.capacity >= filters.minCapacity) &&
      (filters.floor === undefined || room.floor === filters.floor) &&
      (filters.equipment === undefined ||
        room.equipment.includes(filters.equipment)) &&
      (filters.name === undefined ||
        room.name.toLowerCase().includes(filters.name.toLowerCase())),
  );
}
