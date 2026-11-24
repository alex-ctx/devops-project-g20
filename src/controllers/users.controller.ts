import { Request, Response, Router } from 'express';
import { bookings, getNextUserId, rooms, users } from '../models/data';
import { User } from '../models/user.model';
import { isValidUser, isValidUserDTO } from '../utils/users.utils';
import { UsersMapper } from '../mappers/users.mapper';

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
  res.status(200).json(users.map((user) => UsersMapper.toUserDTO(user)));
});

// GET /users/:id: details of one user
usersController.get('/:id', (req: Request, res: Response) => {
  const user = findUser(req.params.id);
  if (!user) {
    res.status(404).json({ error: 'User not found' });
    return;
  }
  res.status(200).json(UsersMapper.toUserDTO(user));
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
    ...UsersMapper.toNewUser(data),
  };
  users.push(user);
  res.status(201).json(UsersMapper.toUserDTO(user));
});

// PUT /users/:id: update of a user
// - The body is a full UserDTO and its id must match the URL
usersController.put('/:id', (req: Request, res: Response) => {
  const data: unknown = req.body;
  if (!isValidUserDTO(data)) {
    res.status(400).json({ error: 'Invalid user data' });
    return;
  }
  if (data.id !== Number(req.params.id)) {
    res.status(400).json({ error: 'User id does not match the URL' });
    return;
  }
  const user = findUser(req.params.id);
  if (!user) {
    res.status(404).json({ error: 'User not found' });
    return;
  }
  if (isEmailUsed(data.email, user.id)) {
    res.status(409).json({ error: 'Email already used' });
    return;
  }
  const updatedUser = UsersMapper.fromUserDTO(data);
  users[users.indexOf(user)] = updatedUser;
  res.status(200).json(UsersMapper.toUserDTO(updatedUser));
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
