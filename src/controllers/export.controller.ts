import { Router, Request, Response } from 'express';
import { rooms, users, bookings } from '../models/data';
import { toCsv } from '../utils/csv.utils';

export function exportRooms(_req: Request, res: Response): void {
  const csv = toCsv(rooms, ['id', 'name', 'capacity', 'floor', 'equipment']);
  res.type('text/csv').send(csv);
}

export function exportBookings(_req: Request, res: Response): void {
  const csv = toCsv(bookings, [
    'id',
    'roomId',
    'userId',
    'date',
    'startTime',
    'endTime',
  ]);
  res.type('text/csv').send(csv);
}

export const exportController = Router();

exportController.get('/rooms', (_req: Request, res: Response) => {
  res
    .type('text/csv')
    .send(toCsv(rooms, ['id', 'name', 'capacity', 'floor', 'equipment']));
});

exportController.get('/users', (_req: Request, res: Response) => {
  res.type('text.csv').send(toCsv(users, ['id', 'name', 'email']));
});

exportController.get('/bookings', (_req: Request, res: Response) => {
  res
    .type('text.csv')
    .send(
      toCsv(users, ['id', 'roomId', 'userId', 'date', 'startTime', 'endTime']),
    );
});
