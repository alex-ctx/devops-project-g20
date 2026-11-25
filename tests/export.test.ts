import request from 'supertest';
import { app } from '../src/app';
import { describe, expect, it } from '@jest/globals';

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
});
