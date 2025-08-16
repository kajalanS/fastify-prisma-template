import supertest from 'supertest';
import { buildApp } from '../app';

let app: any;

beforeAll(async () => {
  app = await buildApp();
});

afterAll(async () => {
  await app.close();
});

test('GET /health returns status ok', async () => {
  const res = await supertest(app.server).get('/health');
  expect(res.status).toBe(200);
  expect(res.body).toEqual({ status: 'ok' });
});
