import { describe, expect, it } from '@jest/globals';
import express from 'express';
import request from 'supertest';
import { app } from '../src/app';
import { errorHandler } from '../src/utils/errors.utils';

describe('error handling', () => {
  it('should answer 400 in JSON on an invalid JSON body', async () => {
    const response = await request(app)
      .post('/rooms')
      .set('Content-Type', 'application/json')
      .send('{ invalid');
    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: 'Invalid JSON body' });
  });

  it('should answer 500 in JSON on an unexpected error', async () => {
    const testApp = express();
    testApp.get('/boom', () => {
      throw new Error('boom');
    });
    testApp.use(errorHandler);

    const response = await request(testApp).get('/boom');
    expect(response.status).toBe(500);
    expect(response.body).toEqual({ error: 'Internal server error' });
  });
});
