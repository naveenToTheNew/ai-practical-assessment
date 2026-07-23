'use strict';

// Applies the schema to the configured database file. Safe to run repeatedly
// (schema uses CREATE TABLE IF NOT EXISTS).
const { getDb } = require('./connection');
const config = require('../config');

getDb();
console.log(`Schema applied to ${config.dbPath}`);
