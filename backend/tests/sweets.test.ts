import request from 'supertest';
import app from '../src/app.js';

async function loginAsAdmin() {
  const res = await request(app).post('/api/auth/login').send({ email: 'admin@sweet.shop', password: 'Admin@1234' });
  return res.body.token as string;
}

describe('Sweets', () => {
  it('lists, creates and purchases sweets', async () => {
    const token = await loginAsAdmin();

    const list = await request(app).get('/api/sweets').set('Authorization', `Bearer ${token}`);
    expect(list.status).toBe(200);

    const create = await request(app).post('/api/sweets').set('Authorization', `Bearer ${token}`).send({
      name: 'Barfi', category: 'Indian', price: 30, quantity: 10
    });
    expect(create.status).toBe(201);
    const id = create.body.id;

    const purchase = await request(app).post(`/api/sweets/${id}/purchase`).set('Authorization', `Bearer ${token}`).send();
    expect(purchase.status).toBe(200);
  });
});