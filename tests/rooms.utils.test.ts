import { describe, expect, it } from '@jest/globals';
import { isValidRoom } from '../src/utils/rooms.utils';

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
