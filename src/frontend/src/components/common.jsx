// Small shared presentational helpers.

export function StatusBadge({ status }) {
  const cls = `badge status-${status.replace(/\s+/g, '-').toLowerCase()}`;
  return <span className={cls}>{status}</span>;
}

export function PriorityBadge({ priority }) {
  return <span className={`badge priority-${priority.toLowerCase()}`}>{priority}</span>;
}

export function ErrorBanner({ error, onDismiss }) {
  if (!error) return null;
  return (
    <div className="banner banner-error" role="alert">
      <span>{error.message || String(error)}</span>
      {onDismiss && (
        <button className="banner-close" onClick={onDismiss} aria-label="Dismiss">
          ×
        </button>
      )}
    </div>
  );
}

// Returns a { field: message } map from an ApiError's validation details.
export function fieldErrors(error) {
  if (!error || !Array.isArray(error.details)) return {};
  return error.details.reduce((acc, d) => {
    if (d && d.field) acc[d.field] = d.message;
    return acc;
  }, {});
}

export function Loading({ label = 'Loading…' }) {
  return <p className="muted">{label}</p>;
}

export function userName(users, id) {
  const u = users.find((x) => x.id === id);
  return u ? u.name : id == null ? 'Unassigned' : `User ${id}`;
}
