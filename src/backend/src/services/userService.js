'use strict';

const { getDb } = require('../db/connection');

function listUsers() {
  return getDb().prepare('SELECT id, name, email, role FROM users ORDER BY id').all();
}

function getUser(id) {
  return getDb().prepare('SELECT id, name, email, role FROM users WHERE id = ?').get(id);
}

function userExists(id) {
  return Boolean(getUser(id));
}

module.exports = { listUsers, getUser, userExists };
