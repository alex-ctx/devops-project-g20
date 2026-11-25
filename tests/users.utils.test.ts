import { describe, expect, it } from '@jest/globals';
import { isValidUser, isValidUserDTO } from '../src/utils/users.utils';

const validUser = {
  name: 'Alice Martin',
  email: 'alice.martin@student.vinci.be',
};

describe('isValidUser', () => {
  it('should accept a valid user', () => {
    expect(isValidUser(validUser)).toBe(true);
  });

  it('should accept an email with spaces around it', () => {
    expect(isValidUser({ ...validUser, email: '  alice@vinci.be  ' })).toBe(
      true,
    );
  });

  it.each([null, 'user', 42])('should reject non-object data %p', (data) => {
    expect(isValidUser(data)).toBe(false);
  });

  it.each(['', '   ', 42, undefined])('should reject the name %p', (name) => {
    expect(isValidUser({ ...validUser, name })).toBe(false);
  });

  it.each(['', 'alice', 'alice@vinci', 'alice @vinci.be', 42, undefined])(
    'should reject the email %p',
    (email) => {
      expect(isValidUser({ ...validUser, email })).toBe(false);
    },
  );
});

describe('isValidUserDTO', () => {
  it('should accept a valid user with its id', () => {
    expect(isValidUserDTO({ id: 1, ...validUser })).toBe(true);
  });

  it.each([undefined, '1', 1.5])('should reject the id %p', (id) => {
    expect(isValidUserDTO({ id, ...validUser })).toBe(false);
  });

  it('should reject a user with invalid fields', () => {
    expect(isValidUserDTO({ id: 1, ...validUser, email: 'alice' })).toBe(false);
  });
});
