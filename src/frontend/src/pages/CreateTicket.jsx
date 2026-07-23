import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { api, ApiError } from '../api/client.js';
import { PRIORITIES } from '../constants.js';
import { ErrorBanner, fieldErrors } from '../components/common.jsx';

// Core has no auth; we simulate the "current user" as the creator.
const CURRENT_USER_ID = 1;

export default function CreateTicket() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    title: '',
    description: '',
    priority: 'Medium',
    assignedTo: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.listUsers().then(setUsers).catch(() => {});
  }, []);

  const fErrors = error instanceof ApiError ? fieldErrors(error) : {};

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  async function onSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const created = await api.createTicket({
        title: form.title,
        description: form.description,
        priority: form.priority,
        assignedTo: form.assignedTo ? Number(form.assignedTo) : null,
        createdBy: CURRENT_USER_ID,
      });
      navigate(`/tickets/${created.id}`);
    } catch (err) {
      setError(err);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="narrow">
      <p>
        <Link to="/">← Back to tickets</Link>
      </p>
      <h1>New Ticket</h1>

      {/* Banner only for non-field errors; field errors render inline. */}
      {error && !(error instanceof ApiError && error.code === 'VALIDATION_ERROR') && (
        <ErrorBanner error={error} onDismiss={() => setError(null)} />
      )}

      <form onSubmit={onSubmit} className="form" noValidate>
        <label className="field">
          <span>Title</span>
          <input className="input" value={form.title} onChange={update('title')} />
          {fErrors.title && <span className="field-error">{fErrors.title}</span>}
        </label>

        <label className="field">
          <span>Description</span>
          <textarea
            className="input"
            rows={5}
            value={form.description}
            onChange={update('description')}
          />
          {fErrors.description && <span className="field-error">{fErrors.description}</span>}
        </label>

        <label className="field">
          <span>Priority</span>
          <select className="input" value={form.priority} onChange={update('priority')}>
            {PRIORITIES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
          {fErrors.priority && <span className="field-error">{fErrors.priority}</span>}
        </label>

        <label className="field">
          <span>Assignee (optional)</span>
          <select className="input" value={form.assignedTo} onChange={update('assignedTo')}>
            <option value="">Unassigned</option>
            {users.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name} ({u.role})
              </option>
            ))}
          </select>
          {fErrors.assignedTo && <span className="field-error">{fErrors.assignedTo}</span>}
        </label>

        <div className="actions">
          <button className="btn btn-primary" type="submit" disabled={submitting}>
            {submitting ? 'Creating…' : 'Create Ticket'}
          </button>
        </div>
      </form>
    </div>
  );
}
