'use strict';

// Seeds sample users, tickets, and comments. Idempotent: clears existing rows first.
// Run from the backend package: `npm run seed` (or `node database/seed.js`).

const { getDb } = require('../src/backend/src/db/connection');

function seed() {
  const db = getDb();

  const now = () => new Date().toISOString();

  const clear = db.transaction(() => {
    db.exec('DELETE FROM comments; DELETE FROM tickets; DELETE FROM users;');
    // reset autoincrement counters if the table exists
    db.exec("DELETE FROM sqlite_sequence WHERE name IN ('users','tickets','comments');");
  });
  clear();

  const insertUser = db.prepare('INSERT INTO users (name, email, role) VALUES (?, ?, ?)');
  const users = [
    ['Asha Rao', 'asha@example.com', 'Agent'],
    ['Ben Carter', 'ben@example.com', 'Agent'],
    ['Chitra Nair', 'chitra@example.com', 'Admin'],
    ['Diego Lopez', 'diego@example.com', 'Agent'],
  ];
  const userIds = users.map((u) => insertUser.run(...u).lastInsertRowid);

  const insertTicket = db.prepare(
    `INSERT INTO tickets (title, description, priority, status, assignedTo, createdBy, createdAt, updatedAt)
     VALUES (@title, @description, @priority, @status, @assignedTo, @createdBy, @createdAt, @updatedAt)`
  );
  const tickets = [
    { title: 'Login returns 500', description: 'Users get a 500 error when submitting the login form.', priority: 'High', status: 'Open', assignedTo: userIds[0], createdBy: userIds[2] },
    { title: 'Slow dashboard load', description: 'The dashboard takes over 10s to load for large accounts.', priority: 'Medium', status: 'In Progress', assignedTo: userIds[1], createdBy: userIds[2] },
    { title: 'Typo on billing page', description: 'The word "recieve" is misspelled on the billing page.', priority: 'Low', status: 'Resolved', assignedTo: userIds[3], createdBy: userIds[0] },
    { title: 'Export to CSV fails', description: 'Exporting a report to CSV downloads an empty file.', priority: 'High', status: 'Open', assignedTo: null, createdBy: userIds[1] },
    { title: 'Password reset email missing', description: 'Reset emails are not delivered to some domains.', priority: 'High', status: 'Cancelled', assignedTo: userIds[0], createdBy: userIds[3] },
    { title: 'Dark mode toggle', description: 'Add a dark mode option in settings.', priority: 'Low', status: 'Closed', assignedTo: userIds[1], createdBy: userIds[2] },
  ];
  const ticketIds = tickets.map((t) => insertTicket.run({ ...t, createdAt: now(), updatedAt: now() }).lastInsertRowid);

  const insertComment = db.prepare(
    `INSERT INTO comments (ticketId, message, createdBy, createdAt) VALUES (?, ?, ?, ?)`
  );
  insertComment.run(ticketIds[0], 'Reproduced on staging, investigating the auth service.', userIds[0], now());
  insertComment.run(ticketIds[0], 'Looks related to a null session token.', userIds[2], now());
  insertComment.run(ticketIds[1], 'Added an index; measuring improvement.', userIds[1], now());

  console.log(`Seeded ${userIds.length} users, ${ticketIds.length} tickets, 3 comments.`);
}

seed();
