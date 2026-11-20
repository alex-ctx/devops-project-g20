import { describe, expect, it } from '@jest/globals';
import { Room } from '../src/models/room.model';
import {
  filterRooms,
  isValidRoom,
  isValidRoomDTO,
  parseRoomFilters,
} from '../src/utils/rooms.utils';

const validRoom = {
  name: 'Room A',
  capacity: 12,
  floor: 2,
  equipment: ['projector', 'whiteboard'],
};

describe('isValidRoom', () => {
  it('should accept a valid room', () => {
    expect(isValidRoom(validRoom)).toBe(true);
  });

  it('should accept a room without equipment on the ground floor', () => {
    expect(isValidRoom({ ...validRoom, floor: 0, equipment: [] })).toBe(true);
  });

  it('should accept a negative floor', () => {
    expect(isValidRoom({ ...validRoom, floor: -1 })).toBe(true);
  });

  it.each([null, 'room', 42])('should reject non-object data %p', (data) => {
    expect(isValidRoom(data)).toBe(false);
  });

  it.each(['', '   ', 42, undefined])('should reject the name %p', (name) => {
    expect(isValidRoom({ ...validRoom, name })).toBe(false);
  });

  it.each([0, -5, 2.5, '10', undefined])(
    'should reject the capacity %p',
    (capacity) => {
      expect(isValidRoom({ ...validRoom, capacity })).toBe(false);
    },
  );

  it.each([1.5, 'two', undefined])('should reject the floor %p', (floor) => {
    expect(isValidRoom({ ...validRoom, floor })).toBe(false);
  });

  it.each(['projector', [1, 2], undefined])(
    'should reject the equipment %p',
    (equipment) => {
      expect(isValidRoom({ ...validRoom, equipment })).toBe(false);
    },
  );
});

describe('parseRoomFilters', () => {
  it('should return no filter for an empty query', () => {
    expect(parseRoomFilters({})).toEqual({});
  });

  it('should read all the filters', () => {
    expect(
      parseRoomFilters({
        minCapacity: '10',
        floor: '2',
        equipment: 'projector',
        name: 'room',
      }),
    ).toEqual({
      minCapacity: 10,
      floor: 2,
      equipment: 'projector',
      name: 'room',
    });
  });

  it.each(['abc', '', '2.5'])(
    'should reject the minCapacity %p',
    (minCapacity) => {
      expect(parseRoomFilters({ minCapacity })).toBeNull();
    },
  );

  it('should reject a floor that is not an integer', () => {
    expect(parseRoomFilters({ floor: 'two' })).toBeNull();
  });

  it('should reject an equipment that is not a string', () => {
    expect(parseRoomFilters({ equipment: ['projector', 'tv'] })).toBeNull();
  });

  it('should reject a name that is not a string', () => {
    expect(parseRoomFilters({ name: ['room'] })).toBeNull();
  });
});

describe('filterRooms', () => {
  const rooms: Room[] = [
    {
      id: 1,
      name: 'Room A',
      capacity: 12,
      floor: 2,
      equipment: ['projector', 'whiteboard'],
    },
    {
      id: 2,
      name: 'Meeting room',
      capacity: 6,
      floor: 1,
      equipment: ['whiteboard'],
    },
    { id: 3, name: 'Auditorium', capacity: 100, floor: 0, equipment: [] },
  ];

  // Returns only the ids, to keep the expectations short
  function ids(result: Room[]): number[] {
    return result.map((room) => room.id);
  }

  it('should return all the rooms without filter', () => {
    expect(ids(filterRooms(rooms, {}))).toEqual([1, 2, 3]);
  });

  it('should filter by minimum capacity', () => {
    expect(ids(filterRooms(rooms, { minCapacity: 10 }))).toEqual([1, 3]);
  });

  it('should filter by floor', () => {
    expect(ids(filterRooms(rooms, { floor: 0 }))).toEqual([3]);
  });

  it('should filter by equipment', () => {
    expect(ids(filterRooms(rooms, { equipment: 'whiteboard' }))).toEqual([
      1, 2,
    ]);
  });

  it('should filter by name without taking the case into account', () => {
    expect(ids(filterRooms(rooms, { name: 'ROOM' }))).toEqual([1, 2]);
  });

  it('should combine the filters', () => {
    expect(
      ids(filterRooms(rooms, { minCapacity: 10, equipment: 'projector' })),
    ).toEqual([1]);
  });
});

describe('isValidRoomDTO', () => {
  it('should accept a valid room with its id', () => {
    expect(isValidRoomDTO({ id: 1, ...validRoom })).toBe(true);
  });

  it.each([undefined, '1', 1.5])('should reject the id %p', (id) => {
    expect(isValidRoomDTO({ id, ...validRoom })).toBe(false);
  });

  it('should reject a room with invalid fields', () => {
    expect(isValidRoomDTO({ id: 1, ...validRoom, capacity: 0 })).toBe(false);
  });
});
