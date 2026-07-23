'use strict';

const fs = require('fs');
const path = require('path');
const Database = require('better-sqlite3');
const config = require('../config');

const SCHEMA_PATH = path.resolve(__dirname, '../../../../database/schema.sql');

let db;

/**
 * Open (or reuse) the SQLite connection and ensure the schema exists.
 * Pass an explicit filename (e.g. ':memory:') to override config — used by tests.
 */
function getDb(filename) {
  if (db && !filename) return db;

  const target = filename || config.dbPath;

  if (target !== ':memory:') {
    fs.mkdirSync(path.dirname(target), { recursive: true });
  }

  const connection = new Database(target);
  connection.pragma('foreign_keys = ON');

  const schema = fs.readFileSync(SCHEMA_PATH, 'utf8');
  connection.exec(schema);

  if (!filename) db = connection;
  return connection;
}

/** Replace the cached connection (used by tests to inject an isolated db). */
function setDb(connection) {
  db = connection;
}

module.exports = { getDb, setDb, SCHEMA_PATH };
