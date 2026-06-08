import request from 'supertest';
import app from '../app.js';

const registerAndGetToken = async () => {
  const res = await request(app).post('/api/auth/register').send({
    name: 'Goal User',
    email: 'goal@example.com',
    password: 'password123',
  });
  return res.body.token;
};

describe('Study Goal API', () => {
  test('rejects protected route without token', async () => {
    const res = await request(app).get('/api/study-goals/current');
    expect(res.statusCode).toBe(401);
  });

  test('creates a study goal and generated plan', async () => {
    const token = await registerAndGetToken();
    const futureDate = new Date();
    futureDate.setMonth(futureDate.getMonth() + 3);

    const res = await request(app)
      .post('/api/study-goals')
      .set('Authorization', `Bearer ${token}`)
      .send({
        exam: 'JLPT',
        level: 'N3',
        deadline: futureDate.toISOString(),
        weeklyHours: 8,
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.exam).toBe('JLPT');
    expect(res.body.plan.length).toBeGreaterThan(0);
  });
});
