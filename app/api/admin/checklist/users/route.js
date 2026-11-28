// app/api/admin/checklist/users/route.js
// Admin manages checklist tool-user (group) accounts.
// GET  - list all tool users with client counts and last activity.
// POST - create a tool user { username, password }.
import { NextResponse } from 'next/server';
import { dbEnabled, query } from '@/lib/db';
import { getSession } from '@/lib/admin-auth';
import { hashPassword } from '@/lib/checklist-auth';

/**
 * Safely turn a driver-returned timestamp into an ISO string. The Postgres
 * driver may return a Date object or a text-format string that `new Date()`
 * cannot parse; this never throws and falls back to the raw value so a bad
 * date can't fail an otherwise-successful request.
 */
function toIso(value) {
  if (value == null) return null;
  const d = value instanceof Date ? value : new Date(value);
  return Number.isNaN(d.getTime()) ? String(value) : d.toISOString();
}

export async function GET(request) {
  if (!getSession(request)) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
  if (!dbEnabled) {
    return NextResponse.json({ error: 'Postgres not configured' }, { status: 503 });
  }

  try {
    const rows =
      (await query(
        `SELECT u.id, u.username, u.status, u.created_at AS "createdAt",
                (SELECT COUNT(*)::int FROM clients c WHERE c.user_id = u.id) AS "clientCount",
                (SELECT MAX(created_at) FROM tool_login_events e WHERE e.user_id = u.id) AS "lastLogin"
           FROM tool_users u ORDER BY u.id`,
      )) ?? [];
    return NextResponse.json({
      users: rows.map((r) => ({ ...r, createdAt: toIso(r.createdAt), lastLogin: toIso(r.lastLogin) })),
    });
  } catch (error) {
    // Reveal the real cause (e.g. a missing table) instead of a bare 500.
    return NextResponse.json({ error: `Database error: ${error?.message || 'query failed'}` }, { status: 500 });
  }
}

export async function POST(request) {
  if (!getSession(request)) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
  if (!dbEnabled) {
    return NextResponse.json({ error: 'Postgres not configured' }, { status: 503 });
  }

  const { username, password } = await request.json().catch(() => ({}));
  const name = String(username || '').trim();
  if (!name) return NextResponse.json({ error: 'User ID is required' }, { status: 400 });
  if (!password || String(password).length < 6) {
    return NextResponse.json({ error: 'Password must be at least 6 characters' }, { status: 400 });
  }

  try {
    const existing = await query('SELECT id FROM tool_users WHERE username = $1', [name]);
    if (existing && existing.length) {
      return NextResponse.json({ error: 'That user ID already exists' }, { status: 409 });
    }

    const hash = hashPassword(String(password));
    const rows = await query(
      `INSERT INTO tool_users (username, password_hash) VALUES ($1, $2)
       RETURNING id, username, status, created_at AS "createdAt"`,
      [name, hash],
    );
    return NextResponse.json(
      { ok: true, user: { ...rows[0], createdAt: toIso(rows[0].createdAt) } },
      { status: 201 },
    );
  } catch (error) {
    return NextResponse.json({ error: `Database error: ${error?.message || 'query failed'}` }, { status: 500 });
  }
}
