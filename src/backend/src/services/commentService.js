'use strict';

const { getDb } = require('../db/connection');
const { getTicket } = require('./ticketService');

function listComments(ticketId) {
  getTicket(ticketId); // throws 404 if the ticket does not exist
  return getDb()
    .prepare('SELECT * FROM comments WHERE ticketId = ? ORDER BY createdAt ASC, id ASC')
    .all(ticketId);
}

function addComment(ticketId, { message, createdBy }) {
  getTicket(ticketId); // throws 404 if the ticket does not exist
  const createdAt = new Date().toISOString();
  const info = getDb()
    .prepare(
      `INSERT INTO comments (ticketId, message, createdBy, createdAt)
       VALUES (@ticketId, @message, @createdBy, @createdAt)`
    )
    .run({ ticketId, message, createdBy, createdAt });
  return getDb().prepare('SELECT * FROM comments WHERE id = ?').get(info.lastInsertRowid);
}

module.exports = { listComments, addComment };
