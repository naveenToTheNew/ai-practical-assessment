// Thin wrapper around fetch. Throws an ApiError carrying the backend error envelope
// so components can show field-level and transition messages.

export class ApiError extends Error {
  constructor(status, payload) {
    const message = payload?.error?.message || `Request failed (${status})`;
    super(message);
    this.status = status;
    this.code = payload?.error?.code;
    this.details = payload?.error?.details;
  }
}

async function request(path, options = {}) {
  const res = await fetch(`/api${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  const isJson = res.headers.get('content-type')?.includes('application/json');
  const payload = isJson ? await res.json() : null;

  if (!res.ok) throw new ApiError(res.status, payload);
  return payload;
}

export const api = {
  listUsers: () => request('/users'),

  listTickets: ({ q, status } = {}) => {
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (status) params.set('status', status);
    const qs = params.toString();
    return request(`/tickets${qs ? `?${qs}` : ''}`);
  },

  getTicket: (id) => request(`/tickets/${id}`),
  createTicket: (body) => request('/tickets', { method: 'POST', body: JSON.stringify(body) }),
  updateTicket: (id, body) => request(`/tickets/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
  changeStatus: (id, status) =>
    request(`/tickets/${id}/status`, { method: 'POST', body: JSON.stringify({ status }) }),

  listComments: (id) => request(`/tickets/${id}/comments`),
  addComment: (id, body) =>
    request(`/tickets/${id}/comments`, { method: 'POST', body: JSON.stringify(body) }),
};
