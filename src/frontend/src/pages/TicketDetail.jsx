import { useEffect, useState, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api, ApiError } from '../api/client.js';
import { PRIORITIES, ALLOWED_TRANSITIONS, TRANSITION_LABELS } from '../constants.js';
import {
  StatusBadge,
  PriorityBadge,
  ErrorBanner,
  Loading,
  fieldErrors,
  userName,
} from '../components/common.jsx';

const CURRENT_USER_ID = 1;

export default function TicketDetail() {
  const { id } = useParams();
  const [ticket, setTicket] = useState(null);
  const [users, setUsers] = useState([]);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState(null);

  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(null);
  const [newComment, setNewComment] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [t, cs] = await Promise.all([api.getTicket(id), api.listComments(id)]);
      setTicket(t);
      setComments(cs);
    } catch (err) {
      if (err instanceof ApiError && err.status === 404) setNotFound(true);
      else setError(err);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    api.listUsers().then(setUsers).catch(() => {});
  }, []);
  useEffect(() => {
    load();
  }, [load]);

  const fErrors = error instanceof ApiError ? fieldErrors(error) : {};

  function startEdit() {
    setForm({
      title: ticket.title,
      description: ticket.description,
      priority: ticket.priority,
      assignedTo: ticket.assignedTo ?? '',
    });
    setEditing(true);
    setError(null);
  }

  async function saveEdit(e) {
    e.preventDefault();
    setError(null);
    try {
      const updated = await api.updateTicket(id, {
        title: form.title,
        description: form.description,
        priority: form.priority,
        assignedTo: form.assignedTo ? Number(form.assignedTo) : null,
      });
      setTicket(updated);
      setEditing(false);
    } catch (err) {
      setError(err);
    }
  }

  async function doTransition(next) {
    setError(null);
    try {
      const updated = await api.changeStatus(id, next);
      setTicket(updated);
    } catch (err) {
      setError(err); // e.g. 409 INVALID_TRANSITION shown in banner
    }
  }

  async function submitComment(e) {
    e.preventDefault();
    setError(null);
    try {
      await api.addComment(id, { message: newComment, createdBy: CURRENT_USER_ID });
      setNewComment('');
      setComments(await api.listComments(id));
    } catch (err) {
      setError(err);
    }
  }

  if (loading) return <Loading />;
  if (notFound)
    return (
      <div>
        <p className="muted">Ticket #{id} was not found.</p>
        <Link to="/">← Back to tickets</Link>
      </div>
    );
  if (!ticket) return <ErrorBanner error={error} />;

  const nextStates = ALLOWED_TRANSITIONS[ticket.status] || [];

  return (
    <div className="narrow">
      <p>
        <Link to="/">← Back to tickets</Link>
      </p>

      <div className="detail-head">
        <h1>
          #{ticket.id} {ticket.title}
        </h1>
        <StatusBadge status={ticket.status} />
      </div>

      <ErrorBanner error={error} onDismiss={() => setError(null)} />

      {/* Status actions */}
      <section className="card">
        <h2>Status</h2>
        <p>
          Current: <StatusBadge status={ticket.status} />
        </p>
        {nextStates.length === 0 ? (
          <p className="muted">This ticket is in a final state.</p>
        ) : (
          <div className="actions">
            {nextStates.map((s) => (
              <button key={s} className="btn" onClick={() => doTransition(s)}>
                {TRANSITION_LABELS[s] || s}
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Fields / edit */}
      <section className="card">
        <div className="detail-head">
          <h2>Details</h2>
          {!editing && (
            <button className="btn" onClick={startEdit}>
              Edit
            </button>
          )}
        </div>

        {!editing ? (
          <dl className="detail-list">
            <dt>Priority</dt>
            <dd>
              <PriorityBadge priority={ticket.priority} />
            </dd>
            <dt>Assignee</dt>
            <dd>{userName(users, ticket.assignedTo)}</dd>
            <dt>Created by</dt>
            <dd>{userName(users, ticket.createdBy)}</dd>
            <dt>Description</dt>
            <dd className="pre">{ticket.description}</dd>
            <dt>Updated</dt>
            <dd>{new Date(ticket.updatedAt).toLocaleString()}</dd>
          </dl>
        ) : (
          <form onSubmit={saveEdit} className="form" noValidate>
            <label className="field">
              <span>Title</span>
              <input
                className="input"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
              {fErrors.title && <span className="field-error">{fErrors.title}</span>}
            </label>
            <label className="field">
              <span>Description</span>
              <textarea
                className="input"
                rows={5}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
              {fErrors.description && (
                <span className="field-error">{fErrors.description}</span>
              )}
            </label>
            <label className="field">
              <span>Priority</span>
              <select
                className="input"
                value={form.priority}
                onChange={(e) => setForm({ ...form, priority: e.target.value })}
              >
                {PRIORITIES.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </label>
            <label className="field">
              <span>Assignee</span>
              <select
                className="input"
                value={form.assignedTo}
                onChange={(e) => setForm({ ...form, assignedTo: e.target.value })}
              >
                <option value="">Unassigned</option>
                {users.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name} ({u.role})
                  </option>
                ))}
              </select>
            </label>
            <div className="actions">
              <button className="btn btn-primary" type="submit">
                Save
              </button>
              <button type="button" className="btn" onClick={() => setEditing(false)}>
                Cancel
              </button>
            </div>
          </form>
        )}
      </section>

      {/* Comments */}
      <section className="card">
        <h2>Comments ({comments.length})</h2>
        {comments.length === 0 ? (
          <p className="muted">No comments yet.</p>
        ) : (
          <ul className="comments">
            {comments.map((c) => (
              <li key={c.id}>
                <div className="comment-meta">
                  {userName(users, c.createdBy)} · {new Date(c.createdAt).toLocaleString()}
                </div>
                <div className="pre">{c.message}</div>
              </li>
            ))}
          </ul>
        )}

        <form onSubmit={submitComment} className="form">
          <label className="field">
            <span>Add a comment</span>
            <textarea
              className="input"
              rows={3}
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
            />
            {fErrors.message && <span className="field-error">{fErrors.message}</span>}
          </label>
          <div className="actions">
            <button className="btn btn-primary" type="submit" disabled={!newComment.trim()}>
              Comment
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
