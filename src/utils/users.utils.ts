import { User } from '../models/user.model';

// Simple email format: something@something.something, without spaces
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidUser(data: unknown): data is Omit<User, 'id'> {
  if (typeof data !== 'object' || data === null) {
    return false;
  }
  const user = data as User;

  // name: non-empty string
  if (typeof user.name !== 'string' || user.name.trim().length === 0) {
    return false;
  }

  // email: string with a valid email format
  if (typeof user.email !== 'string' || !emailPattern.test(user.email.trim())) {
    return false;
  }

  return true;
}
