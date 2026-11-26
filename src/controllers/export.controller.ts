import { Router, Request, Response } from 'express';
import { rooms, users, bookings } from '../models/data';
import { toCsv } from '../utils/csv.utils';
import { RoomsMapper } from '../mappers/rooms.mapper';
import { BookingsMapper } from '../mappers/bookings.mapper';
import { UsersMapper } from '../mappers/users.mapper';

export const exportController = Router();

exportController.get('/rooms', (_req: Request, res: Response) => {
  res.type('text/csv').send(
    toCsv(
      rooms.map((rooms) => RoomsMapper.toRoomDTO(rooms)),
      ['id', 'name', 'capacity', 'floor', 'equipment'],
    ),
  );
});

exportController.get('/users', (_req: Request, res: Response) => {
  res.type('text/csv').send(
    toCsv(
      users.map((users) => UsersMapper.toUserDTO(users)),
      ['id', 'name', 'email'],
    ),
  );
});

exportController.get('/bookings', (_req: Request, res: Response) => {
  res.type('text/csv').send(
    toCsv(
      bookings.map((bookings) => BookingsMapper.toBookingDTO(bookings)),
      ['id', 'roomId', 'userId', 'date', 'startTime', 'endTime'],
    ),
  );
});
