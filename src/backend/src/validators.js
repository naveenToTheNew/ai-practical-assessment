'use strict';

const { ValidationError } = require('./errors');
const statusMachine = require('./domain/statusMachine');
const { userExists } = require('./services/userService');

const PRIORITIES = ['Low', 'Medium', 'High'];

function isNonEmptyString(v) {
  return typeof v === 'string' && v.trim().length > 0;
}

function pushLenError(details, field, value, min, max) {
  const len = typeof value === 'string' ? value.trim().length : 0;
  if (len < min || len > max) {
    details.push({ field, message: `${field} must be ${min}..${max} characters` });
  }
}

/** Validate a create-ticket payload. Returns a normalized object or throws. */
function validateCreateTicket(body) {
  const details = [];

  if (!isNonEmptyString(body.title)) {
    details.push({ field: 'title', message: 'title is required' });
  } else {
    pushLenError(details, 'title', body.title, 1, 200);
  }

  if (!isNonEmptyString(body.description)) {
    details.push({ field: 'description', message: 'description is required' });
  } else {
    pushLenError(details, 'description', body.description, 1, 5000);
  }

  if (!PRIORITIES.includes(body.priority)) {
    details.push({ field: 'priority', message: `priority must be one of ${PRIORITIES.join(', ')}` });
  }

  if (body.createdBy == null) {
    details.push({ field: 'createdBy', message: 'createdBy is required' });
  } else if (!userExists(body.createdBy)) {
    details.push({ field: 'createdBy', message: 'createdBy must reference an existing user' });
  }

  if (body.assignedTo != null && !userExists(body.assignedTo)) {
    details.push({ field: 'assignedTo', message: 'assignedTo must reference an existing user' });
  }

  if ('status' in body) {
    details.push({ field: 'status', message: 'status cannot be set on create (use the status endpoint)' });
  }

  if (details.length) throw ValidationError('Invalid ticket payload', details);

  return {
    title: body.title.trim(),
    description: body.description.trim(),
    priority: body.priority,
    assignedTo: body.assignedTo ?? null,
    createdBy: body.createdBy,
  };
}

/** Validate an update-ticket payload (partial). Returns normalized fields or throws. */
function validateUpdateTicket(body) {
  const details = [];
  const out = {};

  if ('status' in body) {
    details.push({ field: 'status', message: 'status cannot be changed here (use the status endpoint)' });
  }

  if ('title' in body) {
    if (!isNonEmptyString(body.title)) details.push({ field: 'title', message: 'title cannot be empty' });
    else pushLenError(details, 'title', body.title, 1, 200);
    out.title = typeof body.title === 'string' ? body.title.trim() : body.title;
  }

  if ('description' in body) {
    if (!isNonEmptyString(body.description)) details.push({ field: 'description', message: 'description cannot be empty' });
    else pushLenError(details, 'description', body.description, 1, 5000);
    out.description = typeof body.description === 'string' ? body.description.trim() : body.description;
  }

  if ('priority' in body) {
    if (!PRIORITIES.includes(body.priority)) {
      details.push({ field: 'priority', message: `priority must be one of ${PRIORITIES.join(', ')}` });
    }
    out.priority = body.priority;
  }

  if ('assignedTo' in body) {
    if (body.assignedTo != null && !userExists(body.assignedTo)) {
      details.push({ field: 'assignedTo', message: 'assignedTo must reference an existing user' });
    }
    out.assignedTo = body.assignedTo ?? null;
  }

  if (details.length) throw ValidationError('Invalid ticket update', details);
  return out;
}

/** Validate a status-change payload. Returns the target status or throws. */
function validateStatusChange(body) {
  if (!statusMachine.isValidStatus(body.status)) {
    throw ValidationError(
      `status must be one of ${statusMachine.STATUSES.join(', ')}`,
      [{ field: 'status', message: 'invalid or missing status' }]
    );
  }
  return body.status;
}

/** Validate list filters. Returns { q, status } or throws on bad status. */
function validateListQuery(query) {
  const out = {};
  if (query.q != null && String(query.q).trim() !== '') out.q = String(query.q).trim();
  if (query.status != null && String(query.status).trim() !== '') {
    if (!statusMachine.isValidStatus(query.status)) {
      throw ValidationError(
        `status filter must be one of ${statusMachine.STATUSES.join(', ')}`,
        [{ field: 'status', message: 'invalid status filter' }]
      );
    }
    out.status = query.status;
  }
  return out;
}

/** Validate an add-comment payload. Returns normalized object or throws. */
function validateComment(body) {
  const details = [];
  if (!isNonEmptyString(body.message)) {
    details.push({ field: 'message', message: 'message is required' });
  } else {
    pushLenError(details, 'message', body.message, 1, 5000);
  }
  if (body.createdBy == null) {
    details.push({ field: 'createdBy', message: 'createdBy is required' });
  } else if (!userExists(body.createdBy)) {
    details.push({ field: 'createdBy', message: 'createdBy must reference an existing user' });
  }
  if (details.length) throw ValidationError('Invalid comment payload', details);
  return { message: body.message.trim(), createdBy: body.createdBy };
}

module.exports = {
  PRIORITIES,
  validateCreateTicket,
  validateUpdateTicket,
  validateStatusChange,
  validateListQuery,
  validateComment,
};
