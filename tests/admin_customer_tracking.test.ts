import { describe, it, expect } from 'vitest';
import { handleAdminRoute } from '../routes/admin.js';

function request(path: string, body?: unknown, token = 'test-admin') {
  return new Request(`https://mazzgord.com${path}`, {
    method: body === undefined ? 'GET' : 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
}

function makeEnv() {
  const calls: Array<{ sql: string; values: unknown[] }> = [];
  let profile: any = null;
  const notes: any[] = [];
  const env = {
    ADMIN_TOKEN: 'test-admin',
    DB: {
      prepare(sql: string) {
        return {
          bind(...values: unknown[]) {
            return {
              first: async () => {
                calls.push({ sql, values });
                if (sql.includes('SELECT last_contact_at')) return profile ? { last_contact_at: profile.last_contact_at } : null;
                if (sql.includes('SELECT email, name, phone, stage')) return profile;
                return null;
              },
              run: async () => {
                calls.push({ sql, values });
                if (sql.includes('INSERT INTO customer_tracking (')) {
                  profile = { email: values[0], name: values[1] || null, phone: values[2] || null, stage: values[3], priority: values[4], source: values[5], assigned_to: values[6], last_contact_at: values[7], next_follow_up_at: values[8], created_at: '2026-12-19 12:00:00', updated_at: '2026-12-19 12:00:00' };
                }
                if (sql.includes('INSERT INTO customer_tracking_notes')) notes.unshift({ id: notes.length + 1, email: values[0], note: values[1], created_by: 'Admin', created_at: '2026-12-19 12:00:00' });
                return { meta: { changes: 1 } };
              },
              all: async () => {
                calls.push({ sql, values });
                return { results: notes };
              },
            };
          },
        };
      },
    },
  };
  return { env: env as any, calls, getProfile: () => profile, notes };
}

describe('admin customer tracking', () => {
  it('requires admin auth', async () => {
    const { env, calls } = makeEnv();
    const response = await handleAdminRoute('/api/customer-tracking', request('/api/customer-tracking', { email: 'a@example.com' }, 'wrong'), env);
    expect(response?.status).toBe(401);
    expect(calls).toHaveLength(0);
  });

  it('rejects an invalid stage without writing', async () => {
    const { env, calls } = makeEnv();
    const response = await handleAdminRoute('/api/customer-tracking', request('/api/customer-tracking', { email: 'a@example.com', stage: 'unknown' }), env);
    expect(response?.status).toBe(400);
    expect(calls).toHaveLength(0);
  });

  it('saves customer tracking fields and appends an internal note', async () => {
    const { env, calls, getProfile, notes } = makeEnv();
    const response = await handleAdminRoute('/api/customer-tracking', request('/api/customer-tracking', {
      email: 'CLIENT@Example.com', name: 'Client Name', phone: '+90 555 000 0000', stage: 'follow_up', priority: 'high', source: 'website', assigned_to: 'Mehmet', next_follow_up_at: '2026-12-22', note: 'Belge örneği bekleniyor',
    }), env);
    const body = await response!.json();
    expect(response!.status).toBe(200);
    expect(body.success).toBe(true);
    expect(getProfile().email).toBe('client@example.com');
    expect(getProfile().stage).toBe('follow_up');
    expect(getProfile().priority).toBe('high');
    expect(getProfile().next_follow_up_at).toContain('2026-12-22');
    expect(notes).toHaveLength(1);
    expect(notes[0].note).toBe('Belge örneği bekleniyor');
    expect(calls.some(c => c.sql.includes('INSERT INTO customer_tracking_notes'))).toBe(true);
  });
});
