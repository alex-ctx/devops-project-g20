import { beforeEach, describe, expect, it } from '@jest/globals';
import request from 'supertest';
import { app } from '../src/app';
import { resetData, users } from '../src/models/data';

const validBooking = {
  roomId: 1,
  userId: 1,
  date: '2026-11-27',
  startTime: '10:00',
  endTime: '11:00',
};

// Creates a booking through the API (it gets the id 1 after resetData)
async function createBooking(data: object = validBooking) {
  return request(app).post('/bookings').send(data);
}

describe('bookings endpoints', () => {
  beforeEach(async () => {
    resetData();
    // a room (id 1) created through the API
    await request(app)
      .post('/rooms')
      .send({
        name: 'Room A',
        capacity: 12,
        floor: 2,
        equipment: ['projector'],
      });
    // a user (id 1) added directly, the users endpoints are not ready yet
    users.push({ id: 1, name: 'Ada', email: 'ada@example.com' });
  });

  describe('GET /bookings', () => {
    it('should return an empty list at start', async () => {
      const response = await request(app).get('/bookings');
      expect(response.status).toBe(200);
      expect(response.body).toEqual([]);
    });

    it('should return the created bookings', async () => {
      await createBooking();
      const response = await request(app).get('/bookings');
      expect(response.status).toBe(200);
      expect(response.body).toHaveLength(1);
    });
  });

  describe('POST /bookings', () => {
    it('should create a booking and return it with its id', async () => {
      const response = await createBooking();
      expect(response.status).toBe(201);
      expect(response.body).toEqual({ id: 1, ...validBooking });
    });

    it('should answer 400 on invalid data', async () => {
      const response = await createBooking({
        ...validBooking,
        endTime: '09:00',
      });
      expect(response.status).toBe(400);
      expect(response.body).toEqual({ error: 'Invalid booking data' });
    });

    it('should answer 404 on an unknown room', async () => {
      const response = await createBooking({ ...validBooking, roomId: 99 });
      expect(response.status).toBe(404);
      expect(response.body).toEqual({ error: 'Room not found' });
    });

    it('should answer 404 on an unknown user', async () => {
      const response = await createBooking({ ...validBooking, userId: 99 });
      expect(response.status).toBe(404);
      expect(response.body).toEqual({ error: 'User not found' });
    });

    it('should answer 409 when the slot overlaps an existing booking', async () => {
      await createBooking();
      const response = await createBooking({
        ...validBooking,
        startTime: '10:30',
        endTime: '11:30',
      });
      expect(response.status).toBe(409);
      expect(response.body).toEqual({
        error: 'Booking overlaps an existing booking',
      });
    });

    it('should accept a slot that only touches an existing booking', async () => {
      await createBooking();
      const response = await createBooking({
        ...validBooking,
        startTime: '11:00',
        endTime: '12:00',
      });
      expect(response.status).toBe(201);
    });
  });

  describe('GET /bookings/:id', () => {
    it('should return the booking', async () => {
      await createBooking();
      const response = await request(app).get('/bookings/1');
      expect(response.status).toBe(200);
      expect(response.body).toEqual({ id: 1, ...validBooking });
    });

    it('should answer 404 on an unknown booking', async () => {
      const response = await request(app).get('/bookings/99');
      expect(response.status).toBe(404);
      expect(response.body).toEqual({ error: 'Booking not found' });
    });
  });

  describe('DELETE /bookings/:id', () => {
    it('should delete the booking', async () => {
      await createBooking();
      const response = await request(app).delete('/bookings/1');
      expect(response.status).toBe(204);
      const list = await request(app).get('/bookings');
      expect(list.body).toEqual([]);
    });

    it('should answer 404 on an unknown booking', async () => {
      const response = await request(app).delete('/bookings/99');
      expect(response.status).toBe(404);
      expect(response.body).toEqual({ error: 'Booking not found' });
    });
  });
});
