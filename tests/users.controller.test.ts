import { beforeEach, describe, expect, it } from '@jest/globals';
import request from 'supertest';
import { app } from '../src/app';
import { bookings, resetData, rooms } from '../src/models/data';

const validUser = {
  name: 'Alice Martin',
  email: 'alice.martin@student.vinci.be',
};

// Creates a user through the API (it gets the id 1 after resetData)
async function createUser() {
  return request(app).post('/users').send(validUser);
}

describe('users endpoints', () => {
  beforeEach(() => {
    resetData();
  });

  describe('GET /users', () => {
    it('should return an empty list at start', async () => {
      const response = await request(app).get('/users');
      expect(response.status).toBe(200);
      expect(response.body).toEqual([]);
    });

    it('should return the created users', async () => {
      await createUser();
      const response = await request(app).get('/users');
      expect(response.status).toBe(200);
      expect(response.body).toHaveLength(1);
    });
  });

  describe('POST /users', () => {
    it('should create a user and return it with its id', async () => {
      const response = await createUser();
      expect(response.status).toBe(201);
      expect(response.body).toEqual({ id: 1, ...validUser });
    });

    it('should trim the name and the email', async () => {
      const response = await request(app)
        .post('/users')
        .send({ name: '  Bob  ', email: '  bob@vinci.be  ' });
      expect(response.status).toBe(201);
      expect(response.body.name).toBe('Bob');
      expect(response.body.email).toBe('bob@vinci.be');
    });

    it('should answer 400 on invalid data', async () => {
      const response = await request(app)
        .post('/users')
        .send({ ...validUser, email: 'not-an-email' });
      expect(response.status).toBe(400);
      expect(response.body).toEqual({ error: 'Invalid user data' });
    });

    it('should answer 409 when the email is already used', async () => {
      await createUser();
      const response = await request(app)
        .post('/users')
        .send({ name: 'Other', email: 'ALICE.MARTIN@student.vinci.be' });
      expect(response.status).toBe(409);
      expect(response.body).toEqual({ error: 'Email already used' });
    });
  });

  describe('GET /users/:id', () => {
    it('should return the user', async () => {
      await createUser();
      const response = await request(app).get('/users/1');
      expect(response.status).toBe(200);
      expect(response.body).toEqual({ id: 1, ...validUser });
    });

    it('should answer 404 on an unknown user', async () => {
      const response = await request(app).get('/users/99');
      expect(response.status).toBe(404);
      expect(response.body).toEqual({ error: 'User not found' });
    });
  });

  describe('PUT /users/:id', () => {
    it('should update the user', async () => {
      await createUser();
      const response = await request(app)
        .put('/users/1')
        .send({ id: 1, ...validUser, name: 'Alice Dupont' });
      expect(response.status).toBe(200);
      expect(response.body).toEqual({
        id: 1,
        ...validUser,
        name: 'Alice Dupont',
      });
    });

    it('should accept to keep the same email', async () => {
      await createUser();
      const response = await request(app)
        .put('/users/1')
        .send({ id: 1, ...validUser });
      expect(response.status).toBe(200);
    });

    it('should answer 404 on an unknown user', async () => {
      const response = await request(app)
        .put('/users/99')
        .send({ id: 99, ...validUser });
      expect(response.status).toBe(404);
      expect(response.body).toEqual({ error: 'User not found' });
    });

    it('should answer 400 on invalid data', async () => {
      await createUser();
      const response = await request(app)
        .put('/users/1')
        .send({ id: 1, ...validUser, name: '' });
      expect(response.status).toBe(400);
      expect(response.body).toEqual({ error: 'Invalid user data' });
    });

    it('should answer 400 when the id is missing in the body', async () => {
      await createUser();
      const response = await request(app).put('/users/1').send(validUser);
      expect(response.status).toBe(400);
      expect(response.body).toEqual({ error: 'Invalid user data' });
    });

    it('should answer 400 when the id in the body does not match the URL', async () => {
      await createUser();
      const response = await request(app)
        .put('/users/1')
        .send({ id: 2, ...validUser });
      expect(response.status).toBe(400);
      expect(response.body).toEqual({
        error: 'User id does not match the URL',
      });
    });

    it('should answer 409 when the email is used by another user', async () => {
      await createUser();
      await request(app)
        .post('/users')
        .send({ name: 'Bob', email: 'bob@vinci.be' });
      const response = await request(app)
        .put('/users/2')
        .send({ id: 2, name: 'Bob', email: validUser.email });
      expect(response.status).toBe(409);
      expect(response.body).toEqual({ error: 'Email already used' });
    });
  });

  describe('DELETE /users/:id', () => {
    it('should delete the user', async () => {
      await createUser();
      const response = await request(app).delete('/users/1');
      expect(response.status).toBe(204);

      const check = await request(app).get('/users/1');
      expect(check.status).toBe(404);
    });

    it('should answer 404 on an unknown user', async () => {
      const response = await request(app).delete('/users/99');
      expect(response.status).toBe(404);
      expect(response.body).toEqual({ error: 'User not found' });
    });

    it('should answer 409 when the user still has bookings', async () => {
      await createUser();
      bookings.push({
        id: 1,
        roomId: 1,
        userId: 1,
        date: '2026-11-27',
        startTime: '10:00',
        endTime: '11:00',
      });
      const response = await request(app).delete('/users/1');
      expect(response.status).toBe(409);
      expect(response.body).toEqual({ error: 'User has bookings' });
    });
  });

  describe('GET /users/:id/bookings', () => {
    const room = {
      id: 1,
      name: 'Room A',
      capacity: 12,
      floor: 2,
      equipment: ['projector'],
    };

    it('should return an empty list for a user without bookings', async () => {
      await createUser();
      const response = await request(app).get('/users/1/bookings');
      expect(response.status).toBe(200);
      expect(response.body).toEqual([]);
    });

    it('should return the bookings of the user with their room, sorted by date and time', async () => {
      await createUser();
      rooms.push(room);
      bookings.push(
        {
          id: 1,
          roomId: 1,
          userId: 1,
          date: '2026-11-28',
          startTime: '09:00',
          endTime: '10:00',
        },
        {
          id: 2,
          roomId: 1,
          userId: 2,
          date: '2026-11-27',
          startTime: '10:00',
          endTime: '11:00',
        },
        {
          id: 3,
          roomId: 1,
          userId: 1,
          date: '2026-11-27',
          startTime: '14:00',
          endTime: '15:00',
        },
      );
      const response = await request(app).get('/users/1/bookings');
      expect(response.status).toBe(200);
      expect(response.body).toEqual([
        {
          id: 3,
          roomId: 1,
          userId: 1,
          date: '2026-11-27',
          startTime: '14:00',
          endTime: '15:00',
          room,
        },
        {
          id: 1,
          roomId: 1,
          userId: 1,
          date: '2026-11-28',
          startTime: '09:00',
          endTime: '10:00',
          room,
        },
      ]);
    });

    it('should answer 404 on an unknown user', async () => {
      const response = await request(app).get('/users/99/bookings');
      expect(response.status).toBe(404);
      expect(response.body).toEqual({ error: 'User not found' });
    });
  });
});
