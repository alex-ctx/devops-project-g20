import request from 'supertest';
import { app } from '../src/app';
import { describe, expect, it } from '@jest/globals';
import { bookings, users, rooms } from '../src/models/data';

describe('CSV export endpoints', () => {
  it('GET /export/rooms returns CSV with the header line', async () => {
    const response = await request(app).get('/export/rooms');

    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toContain('text/csv');
    expect(response.text.split('\n')[0]).toBe(
      'id;name;capacity;floor;equipment',
    );
  });

  it('GET /export/users returns CSV with the header line', async () => {
    const response = await request(app).get('/export/users');

    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toContain('text/csv');
    expect(response.text.split('\n')[0]).toBe('id;name;email');
  });

  it('GET /export/bookings returns CSV with the header line', async () => {
    const response = await request(app).get('/export/bookings');

    expect(response.status).toBe(200);
    expect(response.header['content-type']).toContain('text/csv');
    expect(response.text.split('\n')[0]).toBe(
      'id;roomId;userId;date;startTime;endTime',
    );
  });

  it('GET /export/rooms returns the rooms data', async () => {
    rooms.push({
      id: 1,
      name: 'Room A',
      capacity: 12,
      floor: 2,
      equipment: ['projector', 'whiteboard'],
    });

    const response = await request(app).get('/export/rooms');

    expect(response.text.split('\n')[1]).toBe(
      '1;Room A;12;2;projector,whiteboard',
    );
  });

  it('GET /export/users returns the users data', async () => {
    users.push({
      id: 1,
      name: 'Alice',
      email: 'alice@example.com',
    });

    const response = await request(app).get('/export/users');

    expect(response.text.split('\n')[1]).toBe('1;Alice;alice@example.com');
  });

  it('GET /export/bookings returns the bookings data', async () => {
    bookings.push({
      id: 1,
      roomId: 2,
      userId: 3,
      date: '2026-11-27',
      startTime: '09:00',
      endTime: '10:00',
    });

    const response = await request(app).get('/export/bookings');

    expect(response.text.split('\n')[1]).toBe('1;2;3;2026-11-27;09:00;10:00');
  });
});
