import supertest from 'supertest';
import { execSync } from 'child_process';
import { buildApp } from '../../../../src/app';

let app: any;

beforeAll(async () => {
  // Apply database migrations before tests
  execSync('npx prisma migrate deploy', { stdio: 'inherit' });
  app = await buildApp();
});

afterAll(async () => {
  await app.close();
});

test('GET /health should return status ok', async () => {
  const res = await supertest(app.server).get('/health');
  expect(res.status).toBe(200);
  expect(res.body).toEqual({ status: 'ok' });
});

test('User flow: create, get, delete, verify', async () => {
  // Create a new user
  const createRes = await supertest(app.server).post('/users').send({
    email: 'test@example.com',
    password: 'password123',
    name: 'Test User'
  });
  expect(createRes.status).toBe(201);
  const userId = createRes.body.id;
  expect(userId).toBeDefined();

  // Get the user
  const getRes = await supertest(app.server).get(`/users/${userId}`);
  expect(getRes.status).toBe(200);
  expect(getRes.body.email).toBe('test@example.com');

  // Delete (soft delete) the user
  const delRes = await supertest(app.server).delete(`/users/${userId}`);
  expect(delRes.status).toBe(204);

  // Getting again should yield 404
  const getRes2 = await supertest(app.server).get(`/users/${userId}`);
  expect(getRes2.status).toBe(404);
});
