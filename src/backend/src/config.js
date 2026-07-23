'use strict';

const path = require('path');
require('dotenv').config();

const backendRoot = path.resolve(__dirname, '..');

const config = {
  port: Number(process.env.PORT) || 4000,
  dbPath: process.env.DB_PATH
    ? path.resolve(backendRoot, process.env.DB_PATH)
    : path.resolve(backendRoot, 'data/support.sqlite'),
  corsOrigin: (process.env.CORS_ORIGIN || 'http://localhost:5173')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean),
};

module.exports = config;
