// Turns /api/status output into the strings and sparkline the panel shows. Pure, so it is unit tested.

const LABELS = { up: 'All systems normal', degraded: 'Degraded', down: 'Down', unknown: 'Collecting data', pending: 'Live after deploy' };

export function ago(ms) {
  const s = Math.max(0, Math.round(ms / 1000));
  if (s < 60) return `${s}s ago`;
  const m = Math.round(s / 60);
  if (m < 60) return `${m} min ago`;
  return `${Math.round(m / 60)} h ago`;
}

/** `data` is the /api/status JSON, or null when the API is not reachable (for example in a preview). */
export function formatStatus(data, now) {
  if (!data) {
    return {
      state: 'pending', stateText: LABELS.pending, uptime: '—', p50: '—', p95: '—', edge: '—', last: '—',
      note: 'The Worker that checks this site is not running here yet. Your page load is measured by your own browser.',
    };
  }
  const state = ['up', 'degraded', 'down', 'unknown'].includes(data.state) ? data.state : 'unknown';
  return {
    state,
    stateText: LABELS[state],
    uptime: data.uptime == null ? '—' : `${Number(data.uptime).toFixed(2)}%`,
    p50: data.p50 == null ? '—' : `${data.p50} ms`,
    p95: data.p95 == null ? '—' : `${data.p95} ms`,
    edge: data.edge ? `Cloudflare ${data.edge}` : '—',
    last: data.last ? ago(now - data.last.t) : '—',
    note: data.count
      ? `${data.count} checks, one every 5 minutes, recorded by a Cloudflare Worker. Your page load is measured by your own browser.`
      : null,
  };
}

/** Polyline points for response times (ok checks) plus red dots for failed checks. */
export function sparkPoints(recent, w, h) {
  if (!Array.isArray(recent) || recent.length < 2) return { line: '', bad: [] };
  const max = Math.max(...recent.map((r) => r.ms), 1);
  const step = w / (recent.length - 1);
  const y = (ms) => Math.round((h - 2 - (ms / max) * (h - 6)) * 10) / 10;
  const okPts = [];
  const bad = [];
  recent.forEach((r, i) => {
    const x = Math.round(i * step * 10) / 10;
    if (r.ok) okPts.push(`${x},${y(r.ms)}`);
    else bad.push([x, h - 3]);
  });
  return { line: okPts.join(' '), bad };
}
