import { Request, Response, Router } from 'express';
import { bookings, getNextBookingId, rooms, users } from '../models/data';
import { Booking } from '../models/booking.model';
import {
  isValidBooking,
  isValidBookingDTO,
  overlaps,
} from '../utils/bookings.utils';
import { BookingsMapper } from '../mappers/bookings.mapper';

export const bookingsController = Router();

/**
 * Returns the booking with the given id, or undefined if it does not exist
 */
function findBooking(id: string): Booking | undefined {
  return bookings.find((booking) => booking.id === Number(id));
}

// GET /bookings: list of all the bookings
bookingsController.get('/', (_req: Request, res: Response) => {
  res
    .status(200)
    .json(bookings.map((booking) => BookingsMapper.toBookingDTO(booking)));
});

// GET /bookings/:id: details of one booking
bookingsController.get('/:id', (req: Request, res: Response) => {
  const booking = findBooking(req.params.id);
  if (!booking) {
    res.status(404).json({ error: 'Booking not found' });
    return;
  }
  res.status(200).json(BookingsMapper.toBookingDTO(booking));
});

// POST /bookings: creation of a booking
bookingsController.post('/', (req: Request, res: Response) => {
  const data: unknown = req.body;
  if (!isValidBooking(data)) {
    res.status(400).json({ error: 'Invalid booking data' });
    return;
  }
  if (!rooms.some((room) => room.id === data.roomId)) {
    res.status(404).json({ error: 'Room not found' });
    return;
  }
  if (!users.some((user) => user.id === data.userId)) {
    res.status(404).json({ error: 'User not found' });
    return;
  }
  if (bookings.some((existing) => overlaps(existing, data))) {
    res.status(409).json({ error: 'Booking overlaps an existing booking' });
    return;
  }
  const booking: Booking = {
    id: getNextBookingId(),
    ...BookingsMapper.toNewBooking(data),
  };
  bookings.push(booking);
  res.status(201).json(BookingsMapper.toBookingDTO(booking));
});

// PUT /bookings/:id: update of a booking (move or extend the slot)
// - The body is a full BookingDTO and its id must match the URL
bookingsController.put('/:id', (req: Request, res: Response) => {
  const data: unknown = req.body;
  if (!isValidBookingDTO(data)) {
    res.status(400).json({ error: 'Invalid booking data' });
    return;
  }
  if (data.id !== Number(req.params.id)) {
    res.status(400).json({ error: 'Booking id does not match the URL' });
    return;
  }
  const booking = findBooking(req.params.id);
  if (!booking) {
    res.status(404).json({ error: 'Booking not found' });
    return;
  }
  if (!rooms.some((room) => room.id === data.roomId)) {
    res.status(404).json({ error: 'Room not found' });
    return;
  }
  if (!users.some((user) => user.id === data.userId)) {
    res.status(404).json({ error: 'User not found' });
    return;
  }
  // the booking does not conflict with itself
  if (
    bookings.some(
      (existing) => existing.id !== booking.id && overlaps(existing, data),
    )
  ) {
    res.status(409).json({ error: 'Booking overlaps an existing booking' });
    return;
  }
  const updatedBooking = BookingsMapper.fromBookingDTO(data);
  bookings[bookings.indexOf(booking)] = updatedBooking;
  res.status(200).json(BookingsMapper.toBookingDTO(updatedBooking));
});

// DELETE /bookings/:id: cancellation of a booking
bookingsController.delete('/:id', (req: Request, res: Response) => {
  const booking = findBooking(req.params.id);
  if (!booking) {
    res.status(404).json({ error: 'Booking not found' });
    return;
  }
  bookings.splice(bookings.indexOf(booking), 1);
  res.status(204).send();
});
