import { Request, Response, Router } from 'express';
import { bookings, getNextBookingId, rooms, users } from '../models/data';
import { Booking } from '../models/booking.model';
import { isValidBooking, overlaps } from '../utils/bookings.utils';

export const bookingsController = Router();

// GET /bookings: list of all the bookings
bookingsController.get('/', (_req: Request, res: Response) => {
  res.status(200).json(bookings);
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
