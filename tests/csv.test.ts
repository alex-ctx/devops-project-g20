import { toCsv } from '../src/utils/csv.utils';
import { describe, expect, it } from '@jest/globals';

describe('toCsv', () => {
  it('converts rows to CSV with a header line', () => {
    const rooms = [
      {
        id: 1,
        name: 'Room A',
        capacity: 12,
        floor: 2,
        equipment: ['projector', 'whiteboard'],
      },
    ];

    const csv = toCsv(rooms, ['id', 'name', 'capacity', 'floor', 'equipment']);

    expect(csv).toBe(
      'id;name;capacity;floor;equipment\n1;Room A;12;2;projector,whiteboard',
    );
  });
});
