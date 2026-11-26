import { describe, expect, it } from '@jest/globals';
import { BookingsMapper } from '../src/mappers/bookings.mapper';
import { Booking, BookingDTO } from '../src/models/booking.model';

const newBookingData = {
  roomId: 1,
  userId: 1,
  date: '2026-11-27',
  startTime: '10:00',
  endTime: '11:00',
};

describe('BookingsMapper', () => {
  it('should map a NewBookingDTO to a NewBooking', () => {
    expect(BookingsMapper.toNewBooking(newBookingData)).toEqual(newBookingData);
  });

  it('should map a Booking to a BookingDTO', () => {
    const booking: Booking = { id: 1, ...newBookingData };
    const dto = BookingsMapper.toBookingDTO(booking);
    expect(dto).toEqual(booking);
    // The DTO is a new object, not the stored booking
    expect(dto).not.toBe(booking);
  });

  it('should map a BookingDTO to a Booking', () => {
    const dto: BookingDTO = { id: 1, ...newBookingData };
    const booking = BookingsMapper.fromBookingDTO(dto);
    expect(booking).toEqual(dto);
    expect(booking).not.toBe(dto);
  });
});
