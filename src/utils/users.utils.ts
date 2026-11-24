import { NewUserDTO, UserDTO } from '../models/user.model';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidUser(data: unknown): data is NewUserDTO {
  if (typeof data !== 'object' || data === null) {
    return false;
  }
  const user = data as NewUserDTO;

  if (typeof user.name !== 'string' || user.name.trim().length === 0) {
    return false;
  }

  // email: string with a valid email format
  if (typeof user.email !== 'string' || !emailPattern.test(user.email.trim())) {
    return false;
  }

  return true;
}

//   Returns true if the data is a full user with its id (used for the update)

export function isValidUserDTO(data: unknown): data is UserDTO {
  return isValidUser(data) && Number.isInteger((data as UserDTO).id);
}
