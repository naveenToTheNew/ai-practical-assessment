'use strict';

const { getDb } = require('../db/connection');
const { NotFoundError, InvalidTransitionError } = require('../errors');
const statusMachine = require('../domain/statusMachine');

function nowIso() {
  return new Date().toISOString();
}

function getTicket(id) {
  const ticket = getDb().prepare('SELECT * FROM tickets WHERE id = ?').get(id);
  if (!ticket) throw NotFoundError(`Ticket ${id} not found`);
  return ticket;
}

function listTickets({ q, status } = {}) {
  const clauses = [];
  const params = {};

  if (status) {
    clauses.push('status = @status');
    params.status = status;
  }
  if (q) {
    clauses.push('(title LIKE @kw OR description LIKE @kw)');
    params.kw = `%${q}%`;
  }

  const where = clauses.length ? `WHERE ${clauses.join(' AND ')}` : '';
  return getDb()
    .prepare(`SELECT * FROM tickets ${where} ORDER BY createdAt DESC, id DESC`)
    .all(params);
}

function createTicket({ title, description, priority, assignedTo, createdBy }) {
  const ts = nowIso();
  const info = getDb()
    .prepare(
      `INSERT INTO tickets (title, description, priority, status, assignedTo, createdBy, createdAt, updatedAt)
       VALUES (@title, @description, @priority, @status, @assignedTo, @createdBy, @createdAt, @updatedAt)`
    )
    .run({
      title,
      description,
      priority,
      status: statusMachine.INITIAL_STATUS,
      assignedTo: assignedTo ?? null,
      createdBy,
      createdAt: ts,
      updatedAt: ts,
    });
  return getTicket(info.lastInsertRowid);
}

function updateTicket(id, fields) {
  const existing = getTicket(id); // throws 404 if missing

  const allowed = ['title', 'description', 'priority', 'assignedTo'];
  const sets = [];
  const params = { id };

  for (const key of allowed) {
    if (Object.prototype.hasOwnProperty.call(fields, key)) {
      sets.push(`${key} = @${key}`);
      params[key] = fields[key];
    }
  }

  if (sets.length === 0) return existing; // nothing to update

  params.updatedAt = nowIso();
  sets.push('updatedAt = @updatedAt');

  getDb().prepare(`UPDATE tickets SET ${sets.join(', ')} WHERE id = @id`).run(params);
  return getTicket(id);
}

function changeStatus(id, nextStatus) {
  const ticket = getTicket(id); // throws 404 if missing

  if (!statusMachine.canTransition(ticket.status, nextStatus)) {
    throw InvalidTransitionError(
      `Cannot change status from "${ticket.status}" to "${nextStatus}"`,
      { from: ticket.status, to: nextStatus, allowed: statusMachine.getAllowedTransitions(ticket.status) }
    );
  }

  getDb()
    .prepare('UPDATE tickets SET status = @status, updatedAt = @updatedAt WHERE id = @id')
    .run({ status: nextStatus, updatedAt: nowIso(), id });
  return getTicket(id);
}

module.exports = { getTicket, listTickets, createTicket, updateTicket, changeStatus };
