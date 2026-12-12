'use client';
import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { TOOL_CATALOG } from '@/lib/tools-catalog';
import { useRouter } from 'next/navigation';

function fmtDate(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return String(iso);
  return d.toLocaleString(undefined, {
    dateStyle: 'short',
    timeStyle: 'short',
  });
}

function todayIso(offsetDays = 0) {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}

const STATUS_STYLES = {
  success: 'border-green-200 bg-green-50 text-green-700',
  error: 'border-red-200 bg-red-50 text-red-700',
  rate_limited: 'border-amber-200 bg-amber-50 text-amber-700',
};

export default function AdminDashboardPage() {
  const router = useRouter();
  const [username, setUsername] = useState(null);
  const [stats, setStats] = useState(null);
  const [checklistStats, setChecklistStats] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [start, setStart] = useState(todayIso(-29));
  const [end, setEnd] = useState(todayIso(0));

  const load = useCallback(async (range) => {
    setBusy(true);
    setError('');
    try {
      const response = await fetch(`/api/admin/stats?start=${range.start}&end=${range.end}`, { cache: 'no-store' });
      if (response.status === 401) {
        router.replace('/admin/login');
        return;
      }
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setError(data.error || 'Could not load usage statistics');
        setStats(null);
        return;
      }
      setStats(data);
    } catch {
      setError('The server could not be reached');
    } finally {
      setBusy(false);
    }
  }, [router]);

  const loadChecklistStats = useCallback(async (range) => {
    try {
      const response = await fetch(`/api/admin/checklist/stats?start=${range.start}&end=${range.end}`, { cache: 'no-store' });
      if (response.status === 401) {
        router.replace('/admin/login');
        return;
      }
      if (response.ok) setChecklistStats(await response.json());
    } catch {
      // Non-critical: the checklist section simply stays empty.
    }
  }, [router]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const response = await fetch('/api/admin/me', { cache: 'no-store' });
        if (!response.ok) {
          router.replace('/admin/login');
          return;
        }
        const me = await response.json();
        if (cancelled) return;
        setUsername(me.username);
        await load({ start, end });
        await loadChecklistStats({ start, end });
      } catch {
        router.replace('/admin/login');
      }
    })();
    return () => {
      cancelled = true;
    };
    // Run once on mount; start/end only feed the initial range.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const applyRange = (event) => {
    event.preventDefault();
    load({ start, end });
    loadChecklistStats({ start, end });
  };

  const logout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    router.replace('/admin/login');
    router.refresh();
  };

  // Every tool on the site, merged with whatever usage was logged. Tools with
  // no logToken (non-AI tools) and not-yet-built "coming" tools show zero.
  const toolRows = useMemo(() => {
    const byToken = new Map((stats?.tools ?? []).map((t) => [t.tool, t]));
    const rows = TOOL_CATALOG.map((tool) => {
      const row = tool.logToken ? byToken.get(tool.logToken) : undefined;
      return {
        key: `tool:${tool.name}`,
        name: tool.name,
        status: tool.status,
        requests: row?.requests ?? 0,
        ips: row?.unique_ips ?? 0,
        lastUsed: row?.lastUsed ?? null,
      };
    });
    // Any logged tool not in the catalog (e.g. a future token): show it too.
    const known = new Set(TOOL_CATALOG.map((t) => t.logToken).filter(Boolean));
    for (const t of stats?.tools ?? []) {
      if (!known.has(t.tool)) {
        rows.push({
          key: `raw:${t.tool}`,
          name: t.tool,
          status: 'live',
          requests: t.requests,
          ips: t.unique_ips,
          lastUsed: t.lastUsed,
        });
      }
    }
    return rows;
  }, [stats]);

  if (username === null) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <p className="text-mute">Checking your session…</p>
      </div>
    );
  }

  const totals = stats?.totals ?? { requests: 0, uniqueIps: 0, byTool: {}, byStatus: {} };
  const maxDaily = Math.max(1, ...(stats?.daily ?? []).map((d) => d.requests));

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
        <div>
          <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ember-dark">Admin</p>
          <h1 className="display text-4xl text-ink sm:text-5xl">Usage dashboard</h1>
          <p className="mt-3 max-w-2xl text-mute">
            Tool usage recorded by the site, across all tools. Signed in as <span className="font-semibold text-ink">{username}</span>.
          </p>
        </div>
        <button
          type="button"
          onClick={logout}
          className="rounded-lg border border-line bg-white px-4 py-2.5 text-sm font-semibold text-mute transition hover:border-ember hover:text-ember-dark"
        >
          Sign out
        </button>
      </div>

      <nav aria-label="Admin" className="mt-6 flex flex-wrap gap-3">
        <span className="rounded-lg border border-ember-border bg-ember-soft px-4 py-2 text-sm font-semibold text-ember-dark">
          Usage Dashboard
        </span>
        <Link
          href="/admin/user-management"
          className="rounded-lg border border-line bg-white px-4 py-2 text-sm font-semibold text-mute transition hover:border-ember hover:text-ember-dark"
        >
          User Management
        </Link>
      </nav>

      {error && (
        <p role="alert" className="mt-6 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}

      <form onSubmit={applyRange} className="mt-6 flex flex-wrap items-end gap-4">
        <label className="block">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-mute">From</span>
          <input
            type="date"
            value={start}
            onChange={(e) => setStart(e.target.value)}
            className="rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink outline-none focus:border-ember focus:ring-2 focus:ring-ember/20"
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-mute">To</span>
          <input
            type="date"
            value={end}
            onChange={(e) => setEnd(e.target.value)}
            className="rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink outline-none focus:border-ember focus:ring-2 focus:ring-ember/20"
          />
        </label>
        <button
          type="submit"
          disabled={busy}
          className="rounded-lg bg-petrol px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-petrol-dark disabled:opacity-60"
        >
          {busy ? 'Loading…' : 'Apply'}
        </button>
      </form>

      {stats && (
        <>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-line bg-white p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-mute">Requests in range</p>
              <p className="display mt-2 text-4xl text-ink">{totals.requests}</p>
              <p className="mt-1 text-sm text-mute">{stats.range.start} – {stats.range.end}</p>
            </div>
            <div className="rounded-xl border border-line bg-white p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-mute">Unique IPs</p>
              <p className="display mt-2 text-4xl text-ink">{totals.uniqueIps}</p>
              <p className="mt-1 text-sm text-mute">distinct visitors in range</p>
            </div>
            <div className="rounded-xl border border-line bg-white p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-mute">AI rate limit</p>
              <p className="display mt-2 text-4xl text-ink">{stats.rateLimit.perDay}</p>
              <p className="mt-1 text-sm text-mute">requests/day per IP on {stats.rateLimit.tool}</p>
            </div>
            <div className="rounded-xl border border-line bg-white p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-mute">Today</p>
              <p className="display mt-2 text-4xl text-ink">
                {stats.daily.filter((d) => d.date === todayIso()).reduce((sum, d) => sum + d.requests, 0)}
              </p>
              <p className="mt-1 text-sm text-mute">requests so far today (UTC)</p>
            </div>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <section className="rounded-xl border border-line bg-white p-6">
              <h2 className="display text-2xl text-ink">By tool</h2>
              <table className="mt-4 w-full text-sm">
                <thead>
                  <tr className="border-b border-line text-left text-xs font-bold uppercase tracking-wider text-mute">
                    <th className="py-2 pr-4">Tool</th>
                    <th className="py-2 pr-4 text-right">Requests</th>
                    <th className="py-2 pr-4 text-right">IPs</th>
                    <th className="py-2">Last used</th>
                  </tr>
                </thead>
                <tbody>
                  {toolRows.map((row) => (
                    <tr key={row.key} className="border-b border-line/60">
                      <td className="py-2.5 pr-4 font-semibold text-ink">
                        {row.name}
                        {row.status === 'coming' && (
                          <span className="ml-2 inline-block rounded-full bg-paper px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-mute">
                            Coming
                          </span>
                        )}
                      </td>
                      <td className="py-2.5 pr-4 text-right tabular-nums">{row.requests}</td>
                      <td className="py-2.5 pr-4 text-right tabular-nums">{row.ips}</td>
                      <td className="py-2.5 text-mute">{row.lastUsed ? fmtDate(row.lastUsed) : '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>

            <section className="rounded-xl border border-line bg-white p-6">
              <h2 className="display text-2xl text-ink">By status</h2>
              <table className="mt-4 w-full text-sm">
                <thead>
                  <tr className="border-b border-line text-left text-xs font-bold uppercase tracking-wider text-mute">
                    <th className="py-2 pr-4">Status</th>
                    <th className="py-2 text-right">Requests</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.statuses.length === 0 && (
                    <tr><td colSpan={2} className="py-4 text-mute">No usage recorded in this range.</td></tr>
                  )}
                  {stats.statuses.map((row) => (
                    <tr key={row.status} className="border-b border-line/60">
                      <td className="py-2.5 pr-4">
                        <span className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-semibold ${STATUS_STYLES[row.status] || 'border-line bg-paper text-mute'}`}>
                          {row.status}
                        </span>
                      </td>
                      <td className="py-2.5 text-right tabular-nums">{row.requests}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <h2 className="display mt-8 text-2xl text-ink">Daily requests</h2>
              <div className="mt-4 flex h-32 items-end gap-1.5">
                {stats.daily.length === 0 && <p className="text-sm text-mute">No usage recorded in this range.</p>}
                {stats.daily.map((day) => (
                  <div key={day.date} className="flex flex-1 flex-col items-center gap-1">
                    <div
                      className="w-full rounded-t bg-petrol/85"
                      style={{ height: `${Math.max(4, (day.requests / maxDaily) * 100)}%` }}
                      title={`${day.date}: ${day.requests} requests`}
                    />
                    <span className="text-[10px] text-mute">{day.date.slice(5)}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <section className="mt-6 rounded-xl border border-line bg-white p-6">
            <h2 className="display text-2xl text-ink">Recent activity</h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-line text-left text-xs font-bold uppercase tracking-wider text-mute">
                    <th className="py-2 pr-4">When</th>
                    <th className="py-2 pr-4">Tool</th>
                    <th className="py-2 pr-4">Status</th>
                    <th className="py-2 pr-4">Pages</th>
                    <th className="py-2 pr-4">Model</th>
                    <th className="py-2">IP</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.recent.length === 0 && (
                    <tr><td colSpan={6} className="py-4 text-mute">No usage recorded yet.</td></tr>
                  )}
                  {stats.recent.map((row) => (
                    <tr key={row.id} className="border-b border-line/60">
                      <td className="py-2.5 pr-4 text-mute">{fmtDate(row.createdAt)}</td>
                      <td className="py-2.5 pr-4 font-semibold text-ink">{row.tool}</td>
                      <td className="py-2.5 pr-4">
                        <span className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-semibold ${STATUS_STYLES[row.status] || 'border-line bg-paper text-mute'}`}>
                          {row.status}
                        </span>
                      </td>
                      <td className="py-2.5 pr-4 tabular-nums">{row.pages}</td>
                      <td className="py-2.5 pr-4 text-mute">{row.model || '—'}</td>
                      <td className="py-2.5 font-mono text-xs text-mute">{row.ip || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Clients' Data Management activity (checklist stats) */}
          {checklistStats && (
            <section className="mt-6 rounded-xl border border-line bg-white p-6">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h2 className="display text-2xl text-ink">Clients' Data Management activity</h2>
                  <p className="mt-1 text-sm text-mute">
                    Daily tool logins (with IP addresses) and tool usage, {checklistStats.range.start} – {checklistStats.range.end}.
                  </p>
                </div>
                <Link
                  href="/admin/user-management"
                  className="rounded-lg border border-line bg-white px-4 py-2 text-sm font-semibold text-mute transition hover:border-ember hover:text-ember-dark"
                >
                  Manage users
                </Link>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-mute">Logins (range)</p>
                  <p className="display mt-1 text-3xl text-ink">{checklistStats.totals.logins}</p>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-mute">Usage (range)</p>
                  <p className="display mt-1 text-3xl text-ink">{checklistStats.totals.usage}</p>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-mute">Tool users</p>
                  <p className="display mt-1 text-3xl text-ink">{checklistStats.users.n}</p>
                  <p className="text-xs text-mute">{checklistStats.users.active} active</p>
                </div>
              </div>

              <div className="mt-6 flex h-28 items-end gap-1.5">
                {checklistStats.daily.length === 0 && <p className="text-sm text-mute">No activity in this range.</p>}
                {checklistStats.daily.map((d) => {
                  const max = Math.max(1, ...checklistStats.daily.map((x) => x.logins));
                  return (
                    <div key={d.date} className="flex flex-1 flex-col items-center gap-1">
                      <div
                        className="w-full rounded-t bg-petrol/85"
                        style={{ height: `${Math.max(4, (d.logins / max) * 100)}%` }}
                        title={`${d.date}: ${d.logins} logins, ${d.usage} uses`}
                      />
                      <span className="text-[10px] text-mute">{d.date.slice(5)}</span>
                    </div>
                  );
                })}
              </div>

              <details className="mt-4">
                <summary className="cursor-pointer text-xs font-semibold text-ember-dark">Logins by IP (per day)</summary>
                <div className="mt-2 max-h-48 overflow-y-auto">
                  {checklistStats.daily.filter((d) => d.logins > 0).length === 0 && (
                    <p className="text-sm text-mute">No logins in this range.</p>
                  )}
                  {checklistStats.daily.filter((d) => d.logins > 0).map((d) => (
                    <div key={d.date} className="border-b border-line/60 py-1.5 text-xs">
                      <span className="font-semibold text-ink">{d.date}</span>
                      <span className="text-mute"> · {d.logins} login(s) · {d.loginIps.join(', ') || 'no IP'}</span>
                    </div>
                  ))}
                </div>
              </details>
            </section>
          )}
        </>
      )}
    </div>
  );
}
