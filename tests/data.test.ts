import { bookings, resetData, rooms, users } from '../src/models/data';
import { describe, expect, it } from '@jest/globals';

describe('resetData', () => {
  it('should empty all the arrays', () => {
    rooms.push({
      id: 1,
      name: 'Room A',
      capacity: 10,
      floor: 1,
      equipment: [],
    });
    users.push({ id: 1, name: 'Ada', email: 'ada@example.com' });
    bookings.push({
      id: 1,
      roomId: 1,
      userId: 1,
      date: '2026-11-27',
      startTime: '10:00',
      endTime: '11:00',
    });

    resetData();

    expect(rooms).toHaveLength(0);
    expect(users).toHaveLength(0);
    expect(bookings).toHaveLength(0);
  });
});
