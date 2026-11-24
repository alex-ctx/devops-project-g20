import { NewUser, NewUserDTO, User, UserDTO } from '../models/user.model';

export class UsersMapper {
  public static toNewUser(dto: NewUserDTO): NewUser {
    return {
      name: dto.name.trim(),
      email: dto.email.trim(),
    };
  }

  // Maps a User model to a UserDTO model
  public static toUserDTO(user: User): UserDTO {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
    };
  }

  // Maps a UserDTO model to a User model
  // - Used for the update
  // - Removes the spaces around the name and the email
  public static fromUserDTO(dto: UserDTO): User {
    return {
      id: dto.id,
      name: dto.name.trim(),
      email: dto.email.trim(),
    };
  }
}
