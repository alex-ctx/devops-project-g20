import { Request, Response, Router } from 'express';
import { bookings, getNextBookingId, rooms, users } from '../models/data';
import { Booking } from '../models/booking.model';
import { isValidBooking, overlaps } from '../utils/bookings.utils';

export const bookingsController = Router();

/**
 * Returns the booking with the given id, or undefined if it does not exist
 */
function findBooking(id: string): Booking | undefined {
  return bookings.find((booking) => booking.id === Number(id));
}

// GET /bookings: list of all the bookings
bookingsController.get('/', (_req: Request, res: Response) => {
  res.status(200).json(bookings);
});

// GET /bookings/:id: details of one booking
bookingsController.get('/:id', (req: Request, res: Response) => {
  const booking = findBooking(req.params.id);
  if (!booking) {
    res.status(404).json({ error: 'Booking not found' });
    return;
  }
  res.status(200).json(booking);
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
    roomId: data.roomId,
    userId: data.userId,
    date: data.date,
    startTime: data.startTime,
    endTime: data.endTime,
  };
  bookings.push(booking);
  res.status(201).json(booking);
});

// PUT /bookings/:id: update of a booking (move or extend the slot)
// - The body is a full booking and its id must match the URL
bookingsController.put('/:id', (req: Request, res: Response) => {
  const data: unknown = req.body;
  if (!isValidBooking(data) || !Number.isInteger((data as Booking).id)) {
    res.status(400).json({ error: 'Invalid booking data' });
    return;
  }
  if ((data as Booking).id !== Number(req.params.id)) {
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
  booking.roomId = data.roomId;
  booking.userId = data.userId;
  booking.date = data.date;
  booking.startTime = data.startTime;
  booking.endTime = data.endTime;
  res.status(200).json(booking);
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
