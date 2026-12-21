// Small, dependency-free page behaviour: section highlight, pointer glow, footer clock,
// the clickable network map and the live status panel. Everything degrades to plain HTML.
import { formatStatus, sparkPoints } from './status-view.js';

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Highlight the left-column link for the section in view.
const spyLinks = [...document.querySelectorAll('[data-spy]')];
if (spyLinks.length && 'IntersectionObserver' in window) {
  const byId = new Map(spyLinks.map((a) => [a.dataset.spy, a]));
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        spyLinks.forEach((a) => a.classList.remove('active'));
        byId.get(e.target.id)?.classList.add('active');
      }
    },
    { rootMargin: '-35% 0px -60% 0px' },
  );
  byId.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
}

// Pointer glow (mouse only).
const glow = document.querySelector('.glow');
if (glow && !reduced && matchMedia('(pointer: fine)').matches) {
  glow.classList.add('on');
  addEventListener('pointermove', (e) => {
    glow.style.setProperty('--gx', `${e.clientX}px`);
    glow.style.setProperty('--gy', `${e.clientY}px`);
  }, { passive: true });
}

// Footer local time.
for (const el of document.querySelectorAll('[data-clock]')) {
  const fmt = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: el.dataset.tz || undefined });
  const tick = () => { el.textContent = fmt.format(new Date()); };
  tick();
  setInterval(tick, 30000);
}

// Network map: one node selected at a time; its links light up.
const map = document.querySelector('[data-netmap]');
if (map) {
  const buttons = [...map.querySelectorAll('[data-node]')];
  const panes = [...map.querySelectorAll('[data-pane]')];
  const lines = [...map.querySelectorAll('[data-link]')];
  const select = (id) => {
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.node === id)));
    panes.forEach((p) => { p.hidden = p.dataset.pane !== id; });
    lines.forEach((l) => l.classList.toggle('hot', l.dataset.link.split(' ').includes(id)));
  };
  buttons.forEach((b) => b.addEventListener('click', () => select(b.dataset.node)));
  if (buttons[0]) select(buttons[0].dataset.node);
}

// Live status panel.
const panel = document.querySelector('[data-status]');
if (panel) {
  const set = (k, v) => { const el = panel.querySelector(`[data-field="${k}"]`); if (el) el.textContent = v; };
  const dot = panel.querySelector('.state-dot');

  // This visitor's own page load, from the browser's navigation timing.
  const nav = performance.getEntriesByType?.('navigation')?.[0];
  const showClient = () => {
    const ms = nav && nav.loadEventEnd > 0 ? nav.loadEventEnd : nav?.domContentLoadedEventEnd;
    if (ms) set('client', `${Math.round(ms)} ms`);
  };
  if (document.readyState === 'complete') showClient(); else addEventListener('load', () => setTimeout(showClient, 0));

  const render = (data) => {
    const v = formatStatus(data, Date.now());
    dot.dataset.s = v.state;
    set('state', v.stateText);
    for (const k of ['uptime', 'p50', 'p95', 'edge', 'last']) set(k, v[k]);
    if (v.note) set('note', v.note);
    const svg = panel.querySelector('[data-spark]');
    const pts = sparkPoints(data?.recent ?? [], 200, 40);
    svg.querySelectorAll('polyline, circle').forEach((n) => n.remove());
    if (pts.line) {
      const pl = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
      pl.setAttribute('points', pts.line);
      svg.append(pl);
      for (const [x, y] of pts.bad) {
        const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        c.setAttribute('cx', x); c.setAttribute('cy', y); c.setAttribute('r', 2); c.setAttribute('class', 'bad');
        svg.append(c);
      }
    }
  };

  const load = async () => {
    try {
      const res = await fetch(new URL('/api/status', location.origin), { headers: { accept: 'application/json' } });
      if (!res.ok || !(res.headers.get('content-type') || '').includes('json')) throw new Error(String(res.status));
      render(await res.json());
    } catch {
      render(null);
    }
  };
  load();
  setInterval(load, 60000);
}
