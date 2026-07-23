'use strict';

const { createApp } = require('./app');
const { getDb } = require('./db/connection');
const config = require('./config');

// Ensure the database (and schema) exist before serving.
getDb();

const app = createApp();
app.listen(config.port, () => {
  console.log(`Support Ticket API listening on http://localhost:${config.port}`);
});
