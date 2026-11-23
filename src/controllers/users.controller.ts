import { Request, Response, Router } from 'express';
import { bookings, getNextUserId, rooms, users } from '../models/data';
import { User } from '../models/user.model';
import { isValidUser } from '../utils/users.utils';

export const usersController = Router();

/**
 * Returns the user with the given id, or undefined if it does not exist
 */
function findUser(id: string): User | undefined {
  return users.find((user) => user.id === Number(id));
}

/**
 * Tells if the email is already used by another user (case is ignored)
 */
function isEmailUsed(email: string, excludedUserId?: number): boolean {
  return users.some(
    (user) =>
      user.id !== excludedUserId &&
      user.email.toLowerCase() === email.trim().toLowerCase(),
  );
}

// GET /users: list of the users
usersController.get('/', (_req: Request, res: Response) => {
  res.status(200).json(users);
});

// GET /users/:id: details of one user
usersController.get('/:id', (req: Request, res: Response) => {
  const user = findUser(req.params.id);
  if (!user) {
    res.status(404).json({ error: 'User not found' });
    return;
  }
  res.status(200).json(user);
});

// GET /users/:id/bookings: history of the bookings of one user, with the room
usersController.get('/:id/bookings', (req: Request, res: Response) => {
  const user = findUser(req.params.id);
  if (!user) {
    res.status(404).json({ error: 'User not found' });
    return;
  }
  const history = bookings
    .filter((booking) => booking.userId === user.id)
    // "YYYY-MM-DD HH:mm" strings can be compared directly
    .sort((first, second) =>
      `${first.date} ${first.startTime}`.localeCompare(
        `${second.date} ${second.startTime}`,
      ),
    )
    .map((booking) => ({
      ...booking,
      room: rooms.find((room) => room.id === booking.roomId),
    }));
  res.status(200).json(history);
});

// POST /users: creation of a user with a unique email
usersController.post('/', (req: Request, res: Response) => {
  const data: unknown = req.body;
  if (!isValidUser(data)) {
    res.status(400).json({ error: 'Invalid user data' });
    return;
  }
  if (isEmailUsed(data.email)) {
    res.status(409).json({ error: 'Email already used' });
    return;
  }
  const user: User = {
    id: getNextUserId(),
    name: data.name.trim(),
    email: data.email.trim(),
  };
  users.push(user);
  res.status(201).json(user);
});

// PUT /users/:id: update of a user (all the fields are required)
usersController.put('/:id', (req: Request, res: Response) => {
  const user = findUser(req.params.id);
  if (!user) {
    res.status(404).json({ error: 'User not found' });
    return;
  }
  const data: unknown = req.body;
  if (!isValidUser(data)) {
    res.status(400).json({ error: 'Invalid user data' });
    return;
  }
  if (isEmailUsed(data.email, user.id)) {
    res.status(409).json({ error: 'Email already used' });
    return;
  }
  user.name = data.name.trim();
  user.email = data.email.trim();
  res.status(200).json(user);
});

// DELETE /users/:id: deletion of a user without bookings
usersController.delete('/:id', (req: Request, res: Response) => {
  const user = findUser(req.params.id);
  if (!user) {
    res.status(404).json({ error: 'User not found' });
    return;
  }
  if (bookings.some((booking) => booking.userId === user.id)) {
    res.status(409).json({ error: 'User has bookings' });
    return;
  }
  users.splice(users.indexOf(user), 1);
  res.status(204).send();
});
