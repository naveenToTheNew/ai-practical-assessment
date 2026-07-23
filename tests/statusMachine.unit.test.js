'use strict';

const path = require('path');
const sm = require(path.resolve(__dirname, '../src/backend/src/domain/statusMachine'));

// Unit tests for the pure state-machine module (no I/O).

describe('statusMachine.getAllowedTransitions', () => {
  test('matches the specified transition table', () => {
    expect(sm.getAllowedTransitions('Open').sort()).toEqual(['Cancelled', 'In Progress']);
    expect(sm.getAllowedTransitions('In Progress').sort()).toEqual(['Cancelled', 'Resolved']);
    expect(sm.getAllowedTransitions('Resolved')).toEqual(['Closed']);
    expect(sm.getAllowedTransitions('Closed')).toEqual([]);
    expect(sm.getAllowedTransitions('Cancelled')).toEqual([]);
  });
});

describe('statusMachine.canTransition', () => {
  test('allows every valid edge', () => {
    expect(sm.canTransition('Open', 'In Progress')).toBe(true);
    expect(sm.canTransition('Open', 'Cancelled')).toBe(true);
    expect(sm.canTransition('In Progress', 'Resolved')).toBe(true);
    expect(sm.canTransition('In Progress', 'Cancelled')).toBe(true);
    expect(sm.canTransition('Resolved', 'Closed')).toBe(true);
  });

  test('rejects same-state transitions', () => {
    for (const s of sm.STATUSES) {
      expect(sm.canTransition(s, s)).toBe(false);
    }
  });

  test('rejects transitions out of terminal states', () => {
    for (const s of sm.STATUSES) {
      expect(sm.canTransition('Closed', s)).toBe(false);
      expect(sm.canTransition('Cancelled', s)).toBe(false);
    }
  });

  test('rejects unknown statuses', () => {
    expect(sm.canTransition('Open', 'Frozen')).toBe(false);
    expect(sm.canTransition('Nope', 'Open')).toBe(false);
  });
});
