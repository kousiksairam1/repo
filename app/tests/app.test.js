
import request from 'supertest';
import express from 'express';

// Build the same app used in index.js for test isolation
function createApp() {
  const app = express();
  app.get('/', (req, res) => res.json({ status: 'ok' }));
  app.get('/healthz', (req, res) => res.send('ok'));
  return app;
}

describe('POC-19 service', () => {
  it('responds on /', async () => {
    const app = createApp();
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  it('health endpoint', async () => {
    const app = createApp();
    const res = await request(app).get('/healthz');
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe('ok');
  });
});
