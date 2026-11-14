import express from 'express';
import { errorHandler, notFoundHandler } from './utils/errors.utils';
import { bookingsController } from './controllers/bookings.controller';
import { exportController } from './controllers/export.controller';
import { roomsController } from './controllers/rooms.controller';
import { usersController } from './controllers/users.controller';

export const app = express();

app.use(express.json());

app.use('/rooms', roomsController);
app.use('/users', usersController);
app.use('/bookings', bookingsController);
app.use('/export', exportController);

app.use(notFoundHandler);
app.use(errorHandler);
