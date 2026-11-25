import { describe, expect, it } from '@jest/globals';
import { UsersMapper } from '../src/mappers/users.mapper';
import { User, UserDTO } from '../src/models/user.model';

describe('UsersMapper', () => {
  it('should map a NewUserDTO to a NewUser', () => {
    const newUser = UsersMapper.toNewUser({
      name: '  Alice Martin  ',
      email: '  alice.martin@student.vinci.be  ',
    });
    expect(newUser).toEqual({
      name: 'Alice Martin',
      email: 'alice.martin@student.vinci.be',
    });
  });

  it('should map a User to a UserDTO', () => {
    const user: User = {
      id: 1,
      name: 'Alice Martin',
      email: 'alice.martin@student.vinci.be',
    };
    const dto = UsersMapper.toUserDTO(user);
    expect(dto).toEqual(user);
    // The DTO is a new object, not the internal user
    expect(dto).not.toBe(user);
  });

  it('should map a UserDTO to a User', () => {
    const dto: UserDTO = {
      id: 1,
      name: '  Alice Martin  ',
      email: '  alice.martin@student.vinci.be  ',
    };
    const user = UsersMapper.fromUserDTO(dto);
    expect(user).toEqual({
      id: 1,
      name: 'Alice Martin',
      email: 'alice.martin@student.vinci.be',
    });
  });
});
