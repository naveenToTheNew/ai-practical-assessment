'use strict';

const ticketService = require('../services/ticketService');
const commentService = require('../services/commentService');
const userService = require('../services/userService');
const {
  validateCreateTicket,
  validateUpdateTicket,
  validateStatusChange,
  validateListQuery,
  validateComment,
} = require('../validators');
const { NotFoundError } = require('../errors');

// Wrap handlers so thrown (sync) errors flow to the error middleware.
const handle = (fn) => (req, res, next) => {
  try {
    fn(req, res, next);
  } catch (err) {
    next(err);
  }
};

function parseId(raw) {
  const id = Number(raw);
  if (!Number.isInteger(id) || id <= 0) throw NotFoundError('Invalid id');
  return id;
}

const listUsers = handle((req, res) => {
  res.json(userService.listUsers());
});

const listTickets = handle((req, res) => {
  const filters = validateListQuery(req.query);
  res.json(ticketService.listTickets(filters));
});

const createTicket = handle((req, res) => {
  const payload = validateCreateTicket(req.body || {});
  res.status(201).json(ticketService.createTicket(payload));
});

const getTicket = handle((req, res) => {
  res.json(ticketService.getTicket(parseId(req.params.id)));
});

const updateTicket = handle((req, res) => {
  const fields = validateUpdateTicket(req.body || {});
  res.json(ticketService.updateTicket(parseId(req.params.id), fields));
});

const changeStatus = handle((req, res) => {
  const status = validateStatusChange(req.body || {});
  res.json(ticketService.changeStatus(parseId(req.params.id), status));
});

const listComments = handle((req, res) => {
  res.json(commentService.listComments(parseId(req.params.id)));
});

const addComment = handle((req, res) => {
  const payload = validateComment(req.body || {});
  res.status(201).json(commentService.addComment(parseId(req.params.id), payload));
});

module.exports = {
  listUsers,
  listTickets,
  createTicket,
  getTicket,
  updateTicket,
  changeStatus,
  listComments,
  addComment,
};
