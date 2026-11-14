import request from 'supertest';
import { app } from '../src/app';
import { describe, expect, it } from '@jest/globals';

describe('app', () => {
  it('should answer 404 on an unknown route', async () => {
    const response = await request(app).get('/unknown');
    expect(response.status).toBe(404);
    expect(response.body).toEqual({ error: 'Route not found' });
  });
});
