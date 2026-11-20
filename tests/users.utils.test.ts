import { describe, expect, it } from '@jest/globals';
import { isValidUser } from '../src/utils/users.utils';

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
