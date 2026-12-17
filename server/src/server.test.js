import test, { after, before } from 'node:test';
import assert from 'node:assert/strict';
import { createServerApp } from './index.js';

let server;
let db;
let baseUrl;

function extractAuthCookie(res) {
  const raw = res.headers.get('set-cookie');
  if (!raw) return '';
  return raw.split(';')[0];
}

before(async () => {
  const created = createServerApp({
    env: {
      THERAPY_MODEL_PROVIDER: 'clinical-local',
      CLIENT_ORIGIN: 'http://localhost:5173',
      DATABASE_PATH: ':memory:',
    },
  });
  db = created.db;

  await new Promise((resolve) => {
    server = created.app.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      baseUrl = `http://127.0.0.1:${addr.port}/api`;
      resolve();
    });
  });
});

after(async () => {
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
  db?.close();
});

test('GET /api/health returns active engine status', async () => {
  const res = await fetch(`${baseUrl}/health`);
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.ok, true);
  assert.equal(body.service, 'serenemind-server');
  assert.equal(body.engine.provider, 'clinical-local');
});

test('POST, GET, and DELETE /api/sessions manage encrypted session lifecycle', async () => {
  const createRes = await fetch(`${baseUrl}/sessions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ modality: 'cbt', mood: 'anxious', ephemeral: false }),
  });
  assert.equal(createRes.status, 201);
  const created = await createRes.json();
  assert.ok(created.sessionId);
  assert.equal(created.modality, 'cbt');
  assert.equal(created.mood, 'anxious');

  const getRes = await fetch(`${baseUrl}/sessions/${encodeURIComponent(created.sessionId)}`);
  assert.equal(getRes.status, 200);
  const fetched = await getRes.json();
  assert.equal(fetched.id, created.sessionId);

  const delRes = await fetch(`${baseUrl}/sessions/${encodeURIComponent(created.sessionId)}`, {
    method: 'DELETE',
  });
  assert.equal(delRes.status, 204);

  const afterDelRes = await fetch(`${baseUrl}/sessions/${encodeURIComponent(created.sessionId)}`);
  assert.equal(afterDelRes.status, 404);
});

test('POST /api/chat/stream validates input and streams clinical SSE events', async () => {
  const invalidRes = await fetch(`${baseUrl}/chat/stream`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message: '   ' }),
  });
  assert.equal(invalidRes.status, 400);

  const streamRes = await fetch(`${baseUrl}/chat/stream`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      modality: 'reflective',
      mood: 'overwhelmed',
      message: 'Work deadlines have been piling up and I cannot seem to slow down.',
      history: [],
    }),
  });

  assert.equal(streamRes.status, 200);
  assert.match(streamRes.headers.get('content-type') || '', /text\/event-stream/);
  const sseText = await streamRes.text();
  assert.match(sseText, /event: meta/);
  assert.match(sseText, /event: safety/);
  assert.match(sseText, /event: clinical_state/);
  assert.match(sseText, /event: token/);
  assert.match(sseText, /event: done/);
});

test('POST /api/chat/summary validates payload and generates structured summary', async () => {
  const emptyRes = await fetch(`${baseUrl}/chat/summary`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages: [] }),
  });
  assert.equal(emptyRes.status, 400);

  const okRes = await fetch(`${baseUrl}/chat/summary`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      modality: 'cbt',
      mood: 'overwhelmed',
      messages: [
        {
          role: 'user',
          content: 'I keep telling myself I should be able to handle everything without resting.',
        },
        {
          role: 'assistant',
          content: 'It sounds exhausting to hold yourself to that standard every day.',
        },
      ],
    }),
  });
  assert.equal(okRes.status, 200);
  const data = await okRes.json();
  assert.ok(data.summary?.headline);
  assert.ok(Array.isArray(data.summary?.keyThemes));
  assert.ok(Array.isArray(data.summary?.helpfulReframes));
  assert.ok(data.summary?.gentleNextStep);
});

test('auth and encrypted SQLite journal endpoints support full signup, sync, signout, and deletion', async () => {
  // Unauthenticated journal access rejected
  const unauthJournal = await fetch(`${baseUrl}/journal`);
  assert.equal(unauthJournal.status, 401);

  // Weak password rejected
  const weakRes = await fetch(`${baseUrl}/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'Sam', email: 'sam@example.com', password: 'short' }),
  });
  assert.equal(weakRes.status, 400);

  // Sign up succeeds and sets HttpOnly sm_auth cookie
  const signupRes = await fetch(`${baseUrl}/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'Sam',
      email: 'sam@example.com',
      password: 'quiet-sanctuary-password',
    }),
  });
  assert.equal(signupRes.status, 201);
  const signupData = await signupRes.json();
  assert.equal(signupData.user.email, 'sam@example.com');
  assert.equal(signupData.user.name, 'Sam');
  const cookie = extractAuthCookie(signupRes);
  assert.match(cookie, /^sm_auth=/);

  // Duplicate email rejected
  const dupRes = await fetch(`${baseUrl}/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'Sam',
      email: 'sam@example.com',
      password: 'another-valid-password',
    }),
  });
  assert.equal(dupRes.status, 409);

  // /auth/me returns authenticated user
  const meRes = await fetch(`${baseUrl}/auth/me`, { headers: { Cookie: cookie } });
  assert.equal(meRes.status, 200);
  const meData = await meRes.json();
  assert.equal(meData.user.email, 'sam@example.com');

  // Put and sync encrypted journal entries
  const putRes = await fetch(`${baseUrl}/journal/local_test_1`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', Cookie: cookie },
    body: JSON.stringify({
      id: 'local_test_1',
      modality: 'cbt',
      mood: 'anxious',
      messages: [
        { id: 'm1', role: 'user', content: 'Feeling tight in my chest today.' },
        { id: 'm2', role: 'assistant', content: 'Let us slow down for one breath.' },
      ],
    }),
  });
  assert.equal(putRes.status, 200);

  const syncRes = await fetch(`${baseUrl}/journal/sync`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: cookie },
    body: JSON.stringify({
      sessions: [
        {
          id: 'local_test_2',
          modality: 'act',
          mood: 'calm',
          messages: [{ id: 'm3', role: 'user', content: 'Reflecting on boundaries.' }],
        },
      ],
    }),
  });
  assert.equal(syncRes.status, 200);
  const synced = await syncRes.json();
  assert.equal(synced.sessions.length, 2);

  // Sign out invalidates token
  const signoutRes = await fetch(`${baseUrl}/auth/signout`, {
    method: 'POST',
    headers: { Cookie: cookie },
  });
  assert.equal(signoutRes.status, 204);

  const afterOutJournal = await fetch(`${baseUrl}/journal`, { headers: { Cookie: cookie } });
  assert.equal(afterOutJournal.status, 401);

  // Wrong password rejected; valid sign in succeeds
  const badLogin = await fetch(`${baseUrl}/auth/signin`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'sam@example.com', password: 'wrong-password' }),
  });
  assert.equal(badLogin.status, 401);

  const loginRes = await fetch(`${baseUrl}/auth/signin`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'sam@example.com', password: 'quiet-sanctuary-password' }),
  });
  assert.equal(loginRes.status, 200);
  const freshCookie = extractAuthCookie(loginRes);
  assert.match(freshCookie, /^sm_auth=/);

  // Delete single entry, then delete entire account
  const delEntry = await fetch(`${baseUrl}/journal/local_test_1`, {
    method: 'DELETE',
    headers: { Cookie: freshCookie },
  });
  assert.equal(delEntry.status, 204);

  const listAfter = await fetch(`${baseUrl}/journal`, { headers: { Cookie: freshCookie } });
  const listData = await listAfter.json();
  assert.equal(listData.sessions.length, 1);

  const delAcc = await fetch(`${baseUrl}/auth/account`, {
    method: 'DELETE',
    headers: { Cookie: freshCookie },
  });
  assert.equal(delAcc.status, 204);

  const afterDelAccount = await fetch(`${baseUrl}/auth/me`, {
    headers: { Cookie: freshCookie },
  });
  const afterDelData = await afterDelAccount.json();
  assert.equal(afterDelData.user, null);
});
