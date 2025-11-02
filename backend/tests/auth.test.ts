import request from 'supertest';
import app from '../src/app.js';

describe('Auth', () => {
  it('registers and logs in a user', async () => {
    const email = `user${Date.now()}@test.com`;
    const reg = await request(app).post('/api/auth/register').send({ email, password: 'Passw0rd!' });
    expect(reg.status).toBe(201);

    const login = await request(app).post('/api/auth/login').send({ email, password: 'Passw0rd!' });
    expect(login.status).toBe(200);
    expect(login.body.token).toBeTruthy();
  });
});