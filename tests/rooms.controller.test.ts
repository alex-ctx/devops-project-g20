import { beforeEach, describe, expect, it } from '@jest/globals';
import request from 'supertest';
import { app } from '../src/app';
import { bookings, resetData } from '../src/models/data';

const validRoom = {
  name: 'Room A',
  capacity: 12,
  floor: 2,
  equipment: ['projector', 'whiteboard'],
};

// Creates a room through the API (it gets the id 1 after resetData)
async function createRoom() {
  return request(app).post('/rooms').send(validRoom);
}

describe('rooms endpoints', () => {
  beforeEach(() => {
    resetData();
  });

  describe('GET /rooms', () => {
    it('should return an empty list at start', async () => {
      const response = await request(app).get('/rooms');
      expect(response.status).toBe(200);
      expect(response.body).toEqual([]);
    });

    it('should return the created rooms', async () => {
      await createRoom();
      const response = await request(app).get('/rooms');
      expect(response.status).toBe(200);
      expect(response.body).toHaveLength(1);
    });
  });

  describe('POST /rooms', () => {
    it('should create a room and return it with its id', async () => {
      const response = await createRoom();
      expect(response.status).toBe(201);
      expect(response.body).toEqual({ id: 1, ...validRoom });
    });

    it('should trim the name', async () => {
      const response = await request(app)
        .post('/rooms')
        .send({ ...validRoom, name: '  Room B  ' });
      expect(response.status).toBe(201);
      expect(response.body.name).toBe('Room B');
    });

    it('should answer 400 on invalid data', async () => {
      const response = await request(app)
        .post('/rooms')
        .send({ ...validRoom, capacity: 0 });
      expect(response.status).toBe(400);
      expect(response.body).toEqual({ error: 'Invalid room data' });
    });
  });

  describe('GET /rooms/:id', () => {
    it('should return the room', async () => {
      await createRoom();
      const response = await request(app).get('/rooms/1');
      expect(response.status).toBe(200);
      expect(response.body).toEqual({ id: 1, ...validRoom });
    });

    it('should answer 404 on an unknown room', async () => {
      const response = await request(app).get('/rooms/99');
      expect(response.status).toBe(404);
      expect(response.body).toEqual({ error: 'Room not found' });
    });
  });

  describe('PUT /rooms/:id', () => {
    it('should update the room', async () => {
      await createRoom();
      const response = await request(app)
        .put('/rooms/1')
        .send({ id: 1, ...validRoom, capacity: 20 });
      expect(response.status).toBe(200);
      expect(response.body).toEqual({ id: 1, ...validRoom, capacity: 20 });
    });

    it('should answer 404 on an unknown room', async () => {
      const response = await request(app)
        .put('/rooms/99')
        .send({ id: 99, ...validRoom });
      expect(response.status).toBe(404);
      expect(response.body).toEqual({ error: 'Room not found' });
    });

    it('should answer 400 on invalid data', async () => {
      await createRoom();
      const response = await request(app)
        .put('/rooms/1')
        .send({ id: 1, ...validRoom, name: '' });
      expect(response.status).toBe(400);
      expect(response.body).toEqual({ error: 'Invalid room data' });
    });

    it('should answer 400 when the id is missing in the body', async () => {
      await createRoom();
      const response = await request(app).put('/rooms/1').send(validRoom);
      expect(response.status).toBe(400);
      expect(response.body).toEqual({ error: 'Invalid room data' });
    });

    it('should answer 400 when the id in the body does not match the URL', async () => {
      await createRoom();
      const response = await request(app)
        .put('/rooms/1')
        .send({ id: 2, ...validRoom });
      expect(response.status).toBe(400);
      expect(response.body).toEqual({
        error: 'Room id does not match the URL',
      });
    });
  });

  describe('DELETE /rooms/:id', () => {
    it('should delete the room', async () => {
      await createRoom();
      const response = await request(app).delete('/rooms/1');
      expect(response.status).toBe(204);

      const check = await request(app).get('/rooms/1');
      expect(check.status).toBe(404);
    });

    it('should answer 404 on an unknown room', async () => {
      const response = await request(app).delete('/rooms/99');
      expect(response.status).toBe(404);
      expect(response.body).toEqual({ error: 'Room not found' });
    });

    it('should answer 409 when the room still has bookings', async () => {
      await createRoom();
      bookings.push({
        id: 1,
        roomId: 1,
        userId: 1,
        date: '2026-11-27',
        startTime: '10:00',
        endTime: '11:00',
      });
      const response = await request(app).delete('/rooms/1');
      expect(response.status).toBe(409);
      expect(response.body).toEqual({ error: 'Room has bookings' });
    });
  });
});

describe('GET /rooms with filters', () => {
  beforeEach(async () => {
    resetData();
    await request(app)
      .post('/rooms')
      .send({
        name: 'Room A',
        capacity: 12,
        floor: 2,
        equipment: ['projector', 'whiteboard'],
      });
    await request(app)
      .post('/rooms')
      .send({
        name: 'Meeting room',
        capacity: 6,
        floor: 1,
        equipment: ['whiteboard'],
      });
  });

  it('should combine the filters', async () => {
    const response = await request(app)
      .get('/rooms')
      .query({ minCapacity: 10, equipment: 'projector' });
    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(1);
    expect(response.body[0].name).toBe('Room A');
  });

  it('should search the name without taking the case into account', async () => {
    const response = await request(app)
      .get('/rooms')
      .query({ name: 'MEETING' });
    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(1);
    expect(response.body[0].name).toBe('Meeting room');
  });

  it('should answer 400 on an invalid filter', async () => {
    const response = await request(app)
      .get('/rooms')
      .query({ minCapacity: 'abc' });
    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: 'Invalid filters' });
  });
});
