'use strict';

/** Typed application error mapped to an HTTP response by the error handler. */
class AppError extends Error {
  constructor(status, code, message, details) {
    super(message);
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

const ValidationError = (message, details) =>
  new AppError(400, 'VALIDATION_ERROR', message, details);

const NotFoundError = (message) =>
  new AppError(404, 'NOT_FOUND', message);

const InvalidTransitionError = (message, details) =>
  new AppError(409, 'INVALID_TRANSITION', message, details);

module.exports = { AppError, ValidationError, NotFoundError, InvalidTransitionError };
