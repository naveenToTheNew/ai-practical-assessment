// Core has no authentication; we simulate the "current user" as a fixed seeded id
// for createdBy / comment attribution. Centralized here so it is defined once.
export const CURRENT_USER_ID = 1;

// UI mirror of the backend state machine. The backend remains the source of truth;
// this only decides which action buttons to show.
export const STATUSES = ['Open', 'In Progress', 'Resolved', 'Closed', 'Cancelled'];
export const PRIORITIES = ['Low', 'Medium', 'High'];

export const ALLOWED_TRANSITIONS = {
  Open: ['In Progress', 'Cancelled'],
  'In Progress': ['Resolved', 'Cancelled'],
  Resolved: ['Closed'],
  Closed: [],
  Cancelled: [],
};

// Friendlier button labels per target status.
export const TRANSITION_LABELS = {
  'In Progress': 'Start Progress',
  Resolved: 'Resolve',
  Closed: 'Close',
  Cancelled: 'Cancel',
};
