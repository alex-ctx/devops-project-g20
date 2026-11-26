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

  it('quotes values containing semicolons and doubles quotes', () => {
    const csv = toCsv([{ name: 'A;B', note: 'say "hi"' }], ['name', 'note']);

    expect(csv).toBe('name;note\n"A;B";"say ""hi"""');
  });

  it('joins array values with commas', () => {
    const csv = toCsv([{ tags: ['a', 'b'] }], ['tags']);

    expect(csv).toBe('tags\na,b');
  });

  it('writes an empty cell for missing values', () => {
    const csv = toCsv([{ id: 1 }], ['id', 'missing']);

    expect(csv).toBe('id;missing\n1;');
  });
});
