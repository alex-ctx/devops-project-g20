import { BookingDTO, NewBookingDTO } from '../models/booking.model';

// Date in YYYY-MM-DD format
export function isValidDate(value: unknown): value is string {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value);
}

// Time in HH:mm format, from 00:00 to 23:59
export function isValidTime(value: unknown): value is string {
  return typeof value === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(value);
}

export function isValidBooking(data: unknown): data is NewBookingDTO {
  if (typeof data !== 'object' || data === null) {
    return false;
  }
  const booking = data as NewBookingDTO;

  // roomId and userId must be positive integers
  if (!Number.isInteger(booking.roomId) || booking.roomId <= 0) {
    return false;
  }
  if (!Number.isInteger(booking.userId) || booking.userId <= 0) {
    return false;
  }

  // The date must be valid
  if (!isValidDate(booking.date)) {
    return false;
  }

  // Start and end times must be valid
  if (!isValidTime(booking.startTime) || !isValidTime(booking.endTime)) {
    return false;
  }

  // The end must be after the start ("HH:mm" strings can be compared directly)
  if (booking.endTime <= booking.startTime) {
    return false;
  }

  return true;
}

/**
 * Returns true if the data is a full booking with its id (used for the update)
 */
export function isValidBookingDTO(data: unknown): data is BookingDTO {
  return isValidBooking(data) && Number.isInteger((data as BookingDTO).id);
}

// Two bookings overlap if they are for the same room, on the same date,
// and their time slots overlap (slots that only touch, like 10:00-11:00
// and 11:00-12:00, do not overlap)
export function overlaps(a: NewBookingDTO, b: NewBookingDTO): boolean {
  return (
    a.roomId === b.roomId &&
    a.date === b.date &&
    a.startTime < b.endTime &&
    b.startTime < a.endTime
  );
}
