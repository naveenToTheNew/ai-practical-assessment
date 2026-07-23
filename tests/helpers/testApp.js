'use strict';

const path = require('path');

const BACKEND = path.resolve(__dirname, '../../src/backend');
const BACKEND_SRC = path.join(BACKEND, 'src');

const { getDb, setDb } = require(path.join(BACKEND_SRC, 'db/connection'));
const { createApp } = require(path.join(BACKEND_SRC, 'app'));

// Resolve supertest from the backend package by absolute path. This keeps superagent's
// nested dependency resolution intact (it finds its own mime@2 rather than the
// top-level mime@1 pulled in by express/send).
const request = require(path.join(BACKEND, 'node_modules/supertest'));

// Creates a fresh in-memory database (schema applied), seeds two users, and points
// the app's connection at it. Returns { app, db, users } for a fully isolated test.
function buildTestContext() {
  const db = getDb(':memory:'); // new connection, schema applied, not cached
  setDb(db); // make services use this isolated db

  const insert = db.prepare('INSERT INTO users (name, email, role) VALUES (?, ?, ?)');
  const u1 = insert.run('Tester One', 'tester1@example.com', 'Agent').lastInsertRowid;
  const u2 = insert.run('Tester Two', 'tester2@example.com', 'Admin').lastInsertRowid;

  return { app: createApp(), db, users: { u1, u2 } };
}

module.exports = { buildTestContext, request };
