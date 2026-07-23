'use strict';

const { buildTestContext, request } = require('./helpers/testApp');

// The signature Core test tier: prove the ticket status state machine through the API.
// Valid transitions succeed; invalid transitions are rejected and leave status unchanged.

let app;
let users;

beforeEach(() => {
  ({ app, users } = buildTestContext());
});

// Create a ticket (always starts in "Open") and return it.
async function createTicket(overrides = {}) {
  const res = await request(app)
    .post('/api/tickets')
    .send({
      title: 'State machine ticket',
      description: 'Used to exercise transitions',
      priority: 'Medium',
      createdBy: users.u1,
      ...overrides,
    });
  expect(res.status).toBe(201);
  expect(res.body.status).toBe('Open');
  return res.body;
}

// Drive a ticket to a target status via a known-valid path, asserting each hop.
async function driveTo(id, path) {
  for (const status of path) {
    const res = await request(app).post(`/api/tickets/${id}/status`).send({ status });
    expect(res.status).toBe(200);
    expect(res.body.status).toBe(status);
  }
}

describe('Valid transitions succeed', () => {
  const validCases = [
    { from: 'Open', to: 'In Progress', path: [] },
    { from: 'Open', to: 'Cancelled', path: [] },
    { from: 'In Progress', to: 'Resolved', path: ['In Progress'] },
    { from: 'In Progress', to: 'Cancelled', path: ['In Progress'] },
    { from: 'Resolved', to: 'Closed', path: ['In Progress', 'Resolved'] },
  ];

  test.each(validCases)('$from -> $to is allowed', async ({ to, path }) => {
    const ticket = await createTicket();
    await driveTo(ticket.id, path); // move into `from`
    const res = await request(app).post(`/api/tickets/${ticket.id}/status`).send({ status: to });
    expect(res.status).toBe(200);
    expect(res.body.status).toBe(to);

    // Persisted: re-fetch confirms the new status.
    const check = await request(app).get(`/api/tickets/${ticket.id}`);
    expect(check.body.status).toBe(to);
  });
});

describe('Invalid transitions are rejected', () => {
  const invalidCases = [
    { to: 'Resolved', path: [], from: 'Open' },
    { to: 'Closed', path: [], from: 'Open' },
    { to: 'Open', path: [], from: 'Open' }, // same-state no-op
    { to: 'Closed', path: ['In Progress'], from: 'In Progress' },
    { to: 'Open', path: ['In Progress'], from: 'In Progress' },
    { to: 'In Progress', path: ['In Progress', 'Resolved'], from: 'Resolved' },
    { to: 'Cancelled', path: ['In Progress', 'Resolved'], from: 'Resolved' },
    { to: 'In Progress', path: ['In Progress', 'Cancelled'], from: 'Cancelled' }, // terminal
    { to: 'Open', path: ['In Progress', 'Resolved', 'Closed'], from: 'Closed' }, // terminal
  ];

  test.each(invalidCases)('$from -> $to is rejected with 409', async ({ from, to, path }) => {
    const ticket = await createTicket();
    await driveTo(ticket.id, path);

    const res = await request(app).post(`/api/tickets/${ticket.id}/status`).send({ status: to });
    expect(res.status).toBe(409);
    expect(res.body.error.code).toBe('INVALID_TRANSITION');

    // Status must be unchanged after a rejected transition.
    const check = await request(app).get(`/api/tickets/${ticket.id}`);
    expect(check.body.status).toBe(from);
  });
});

describe('Status change validation', () => {
  test('missing status -> 400 VALIDATION_ERROR', async () => {
    const ticket = await createTicket();
    const res = await request(app).post(`/api/tickets/${ticket.id}/status`).send({});
    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
  });

  test('invalid enum status -> 400 VALIDATION_ERROR', async () => {
    const ticket = await createTicket();
    const res = await request(app)
      .post(`/api/tickets/${ticket.id}/status`)
      .send({ status: 'Frozen' });
    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
  });

  test('status change on unknown ticket -> 404 NOT_FOUND', async () => {
    const res = await request(app).post('/api/tickets/9999/status').send({ status: 'In Progress' });
    expect(res.status).toBe(404);
    expect(res.body.error.code).toBe('NOT_FOUND');
  });
});
