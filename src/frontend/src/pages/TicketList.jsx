import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client.js';
import { STATUSES } from '../constants.js';
import {
  StatusBadge,
  PriorityBadge,
  ErrorBanner,
  Loading,
  userName,
} from '../components/common.jsx';

export default function TicketList() {
  const [tickets, setTickets] = useState([]);
  const [users, setUsers] = useState([]);
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.listUsers().then(setUsers).catch(() => {});
  }, []);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    // Debounce keyword search a little so we don't fetch on every keystroke.
    const t = setTimeout(() => {
      api
        .listTickets({ q: q.trim() || undefined, status: status || undefined })
        .then((data) => active && setTickets(data))
        .catch((err) => active && setError(err))
        .finally(() => active && setLoading(false));
    }, 250);
    return () => {
      active = false;
      clearTimeout(t);
    };
  }, [q, status]);

  return (
    <div>
      <h1>Tickets</h1>

      <div className="toolbar">
        <input
          className="input"
          type="search"
          placeholder="Search title or description…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          aria-label="Keyword search"
        />
        <select
          className="input"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          aria-label="Filter by status"
        >
          <option value="">All statuses</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <ErrorBanner error={error} onDismiss={() => setError(null)} />

      {loading ? (
        <Loading />
      ) : tickets.length === 0 ? (
        <p className="muted">No tickets match your search.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Assignee</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map((t) => (
              <tr key={t.id}>
                <td>#{t.id}</td>
                <td>
                  <Link to={`/tickets/${t.id}`}>{t.title}</Link>
                </td>
                <td>
                  <PriorityBadge priority={t.priority} />
                </td>
                <td>
                  <StatusBadge status={t.status} />
                </td>
                <td>{userName(users, t.assignedTo)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
