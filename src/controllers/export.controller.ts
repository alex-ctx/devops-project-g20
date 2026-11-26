import { Router, Request, Response } from 'express';
import { rooms, users, bookings } from '../models/data';
import { toCsv } from '../utils/csv.utils';

export const exportController = Router();

exportController.get('/rooms', (_req: Request, res: Response) => {
  res
    .type('text/csv')
    .send(toCsv(rooms, ['id', 'name', 'capacity', 'floor', 'equipment']));
});

exportController.get('/users', (_req: Request, res: Response) => {
  res.type('text/csv').send(toCsv(users, ['id', 'name', 'email']));
});

exportController.get('/bookings', (_req: Request, res: Response) => {
  res
    .type('text/csv')
    .send(
      toCsv(bookings, [
        'id',
        'roomId',
        'userId',
        'date',
        'startTime',
        'endTime',
      ]),
    );
});
