'use strict';

const { buildTestContext, request } = require('./helpers/testApp');

// Lightweight coverage of create validation and search/filter behavior.

let app;
let users;

beforeEach(() => {
  ({ app, users } = buildTestContext());
});

describe('Create validation', () => {
  test('rejects missing required fields with field details', async () => {
    const res = await request(app).post('/api/tickets').send({ title: 'x' });
    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
    const fields = res.body.error.details.map((d) => d.field);
    expect(fields).toEqual(expect.arrayContaining(['description', 'priority', 'createdBy']));
  });

  test('rejects an invalid priority enum', async () => {
    const res = await request(app)
      .post('/api/tickets')
      .send({ title: 'T', description: 'D', priority: 'Urgent', createdBy: users.u1 });
    expect(res.status).toBe(400);
  });

  test('rejects assigning to a non-existent user', async () => {
    const res = await request(app)
      .post('/api/tickets')
      .send({ title: 'T', description: 'D', priority: 'Low', createdBy: users.u1, assignedTo: 9999 });
    expect(res.status).toBe(400);
  });

  test('rejects setting status on create', async () => {
    const res = await request(app)
      .post('/api/tickets')
      .send({ title: 'T', description: 'D', priority: 'Low', createdBy: users.u1, status: 'Closed' });
    expect(res.status).toBe(400);
  });

  test('malformed JSON body -> 400 VALIDATION_ERROR (not 500)', async () => {
    const res = await request(app)
      .post('/api/tickets')
      .set('Content-Type', 'application/json')
      .send('{"title": "oops"'); // truncated / invalid JSON
    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
  });
});

describe('Search and filter', () => {
  beforeEach(async () => {
    await request(app).post('/api/tickets').send({ title: 'Login fails', description: 'auth error', priority: 'High', createdBy: users.u1 });
    await request(app).post('/api/tickets').send({ title: 'Export CSV', description: 'empty file', priority: 'Low', createdBy: users.u1 });
    const p = await request(app).post('/api/tickets').send({ title: 'Slow page', description: 'dashboard latency', priority: 'Medium', createdBy: users.u1 });
    await request(app).post(`/api/tickets/${p.body.id}/status`).send({ status: 'In Progress' });
  });

  test('keyword search matches title/description (case-insensitive)', async () => {
    const res = await request(app).get('/api/tickets?q=login');
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(1);
    expect(res.body[0].title).toBe('Login fails');
  });

  test('status filter returns only matching tickets', async () => {
    const res = await request(app).get('/api/tickets?status=In Progress');
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(1);
    expect(res.body[0].title).toBe('Slow page');
  });

  test('invalid status filter -> 400', async () => {
    const res = await request(app).get('/api/tickets?status=Frozen');
    expect(res.status).toBe(400);
  });

  test('no matches returns an empty array, not an error', async () => {
    const res = await request(app).get('/api/tickets?q=zzz-nothing');
    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });
});
