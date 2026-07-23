'use strict';

// The signature judgment piece: the ticket status state machine.
// This module is the single authority for whether a status change is allowed.
// It is pure (no I/O) so it is easy to test in isolation and through the API.

const STATUSES = ['Open', 'In Progress', 'Resolved', 'Closed', 'Cancelled'];

// from -> list of allowed target states
const TRANSITIONS = Object.freeze({
  Open: ['In Progress', 'Cancelled'],
  'In Progress': ['Resolved', 'Cancelled'],
  Resolved: ['Closed'],
  Closed: [], // terminal
  Cancelled: [], // terminal
});

const INITIAL_STATUS = 'Open';

function isValidStatus(status) {
  return STATUSES.includes(status);
}

/** Allowed next states from a given status (empty for terminal states). */
function getAllowedTransitions(from) {
  return TRANSITIONS[from] ? [...TRANSITIONS[from]] : [];
}

/**
 * Whether moving from `from` to `to` is permitted.
 * Same-state moves are NOT allowed (they are not in any transition list).
 */
function canTransition(from, to) {
  if (!isValidStatus(from) || !isValidStatus(to)) return false;
  return getAllowedTransitions(from).includes(to);
}

module.exports = {
  STATUSES,
  TRANSITIONS,
  INITIAL_STATUS,
  isValidStatus,
  getAllowedTransitions,
  canTransition,
};
