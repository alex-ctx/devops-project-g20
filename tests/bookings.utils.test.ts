import { describe, expect, it } from '@jest/globals';
import {
  isValidBooking,
  isValidBookingDTO,
  isValidDate,
  isValidTime,
  overlaps,
} from '../src/utils/bookings.utils';

const validBooking = {
  roomId: 1,
  userId: 1,
  date: '2026-11-27',
  startTime: '10:00',
  endTime: '11:00',
};

describe('isValidDate', () => {
  it.each(['2026-11-27', '2028-02-29'])('should accept the date %p', (date) => {
    expect(isValidDate(date)).toBe(true);
  });

  it.each(['27-11-2026', '2026-2-3', '', 20261127])(
    'should reject the date %p',
    (date) => {
      expect(isValidDate(date)).toBe(false);
    },
  );
});

describe('isValidTime', () => {
  it.each(['00:00', '09:30', '23:59'])('should accept the time %p', (time) => {
    expect(isValidTime(time)).toBe(true);
  });

  it.each(['24:00', '9:30', '12:60', '1230', '', 1230])(
    'should reject the time %p',
    (time) => {
      expect(isValidTime(time)).toBe(false);
    },
  );
});

describe('isValidBooking', () => {
  it('should accept a valid booking', () => {
    expect(isValidBooking(validBooking)).toBe(true);
  });

  it.each([null, 'booking', 42])('should reject non-object data %p', (data) => {
    expect(isValidBooking(data)).toBe(false);
  });

  it.each([0, -1, 1.5, '1', undefined])(
    'should reject the roomId %p',
    (roomId) => {
      expect(isValidBooking({ ...validBooking, roomId })).toBe(false);
    },
  );

  it.each([0, -1, 1.5, '1', undefined])(
    'should reject the userId %p',
    (userId) => {
      expect(isValidBooking({ ...validBooking, userId })).toBe(false);
    },
  );

  it.each(['27/11/2026', undefined])('should reject the date %p', (date) => {
    expect(isValidBooking({ ...validBooking, date })).toBe(false);
  });

  it.each(['10h', undefined])(
    'should reject the start time %p',
    (startTime) => {
      expect(isValidBooking({ ...validBooking, startTime })).toBe(false);
    },
  );

  it.each(['11h', undefined])('should reject the end time %p', (endTime) => {
    expect(isValidBooking({ ...validBooking, endTime })).toBe(false);
  });

  it('should reject an end time equal to the start time', () => {
    expect(isValidBooking({ ...validBooking, endTime: '10:00' })).toBe(false);
  });

  it('should reject an end time before the start time', () => {
    expect(isValidBooking({ ...validBooking, endTime: '09:00' })).toBe(false);
  });
});

describe('overlaps', () => {
  it('should detect two slots that overlap', () => {
    expect(
      overlaps(validBooking, {
        ...validBooking,
        startTime: '10:30',
        endTime: '11:30',
      }),
    ).toBe(true);
  });

  it('should detect a slot inside another one', () => {
    expect(
      overlaps(validBooking, {
        ...validBooking,
        startTime: '10:15',
        endTime: '10:45',
      }),
    ).toBe(true);
  });

  it('should accept two slots that only touch', () => {
    expect(
      overlaps(validBooking, {
        ...validBooking,
        startTime: '11:00',
        endTime: '12:00',
      }),
    ).toBe(false);
  });

  it('should accept the same slot in another room', () => {
    expect(overlaps(validBooking, { ...validBooking, roomId: 2 })).toBe(false);
  });

  it('should accept the same slot on another date', () => {
    expect(
      overlaps(validBooking, { ...validBooking, date: '2026-11-28' }),
    ).toBe(false);
  });
});

describe('isValidBookingDTO', () => {
  it('should accept a valid booking with its id', () => {
    expect(isValidBookingDTO({ id: 1, ...validBooking })).toBe(true);
  });

  it.each([undefined, '1', 1.5])('should reject the id %p', (id) => {
    expect(isValidBookingDTO({ id, ...validBooking })).toBe(false);
  });

  it('should reject invalid booking data even with an id', () => {
    expect(
      isValidBookingDTO({ id: 1, ...validBooking, endTime: '09:00' }),
    ).toBe(false);
  });
});
