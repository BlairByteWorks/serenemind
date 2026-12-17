const API_BASE = '/api';

async function parseErrorMessage(res, fallback) {
  try {
    const data = await res.json();
    if (data?.error) return data.error;
  } catch {
    // ignore json parse failure
  }
  return fallback;
}

export async function fetchEngineHealth() {
  const res = await fetch(`${API_BASE}/health`, { credentials: 'include' });
  if (!res.ok) {
    throw new Error('Unable to reach SereneMind server');
  }
  return res.json();
}

export async function fetchCurrentUser() {
  const res = await fetch(`${API_BASE}/auth/me`, { credentials: 'include' });
  if (!res.ok) return null;
  const data = await res.json();
  return data.user || null;
}

export async function signUpUser({ name, email, password }) {
  const res = await fetch(`${API_BASE}/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ name, email, password }),
  });
  if (!res.ok) {
    throw new Error(await parseErrorMessage(res, 'Unable to create your account.'));
  }
  const data = await res.json();
  return data.user;
}

export async function signInUser({ email, password }) {
  const res = await fetch(`${API_BASE}/auth/signin`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) {
    throw new Error(await parseErrorMessage(res, 'Invalid email or password.'));
  }
  const data = await res.json();
  return data.user;
}

export async function signOutUser() {
  await fetch(`${API_BASE}/auth/signout`, {
    method: 'POST',
    credentials: 'include',
  }).catch(() => {});
}

export async function deleteUserAccount() {
  const res = await fetch(`${API_BASE}/auth/account`, {
    method: 'DELETE',
    credentials: 'include',
  });
  if (!res.ok) {
    throw new Error(await parseErrorMessage(res, 'Unable to delete account right now.'));
  }
}

export async function fetchRemoteJournal() {
  const res = await fetch(`${API_BASE}/journal`, { credentials: 'include' });
  if (!res.ok) {
    throw new Error(await parseErrorMessage(res, 'Unable to load synced journal.'));
  }
  const data = await res.json();
  return Array.isArray(data.sessions) ? data.sessions : [];
}

export async function saveRemoteJournalEntry(record) {
  if (!record?.id) return;
  await fetch(`${API_BASE}/journal/${encodeURIComponent(record.id)}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(record),
  }).catch(() => {});
}

export async function syncRemoteJournal(sessions) {
  const res = await fetch(`${API_BASE}/journal/sync`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ sessions }),
  });
  if (!res.ok) {
    throw new Error(await parseErrorMessage(res, 'Unable to sync local journal.'));
  }
  const data = await res.json();
  return Array.isArray(data.sessions) ? data.sessions : [];
}

export async function deleteRemoteJournalEntry(id) {
  if (!id) return;
  await fetch(`${API_BASE}/journal/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    credentials: 'include',
  }).catch(() => {});
}

export async function wipeRemoteJournal() {
  await fetch(`${API_BASE}/journal`, {
    method: 'DELETE',
    credentials: 'include',
  }).catch(() => {});
}

export async function createRemoteSession({ modality, mood, ephemeral }) {
  const res = await fetch(`${API_BASE}/sessions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ modality, mood, ephemeral }),
  });
  if (!res.ok) {
    throw new Error('Unable to initialize therapy session');
  }
  return res.json();
}

export async function deleteRemoteSession(sessionId) {
  if (!sessionId) return;
  await fetch(`${API_BASE}/sessions/${encodeURIComponent(sessionId)}`, {
    method: 'DELETE',
    credentials: 'include',
  }).catch(() => {});
}

export async function streamTherapyMessage({
  sessionId,
  message,
  modality,
  mood,
  ephemeral,
  history,
  signal,
  onEvent,
}) {
  const res = await fetch(`${API_BASE}/chat/stream`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({
      sessionId,
      message,
      modality,
      mood,
      ephemeral,
      history,
    }),
    signal,
  });

  if (!res.ok || !res.body) {
    throw new Error(await parseErrorMessage(res, 'Unable to connect to the therapy server.'));
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';

  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });

    const frames = buffer.split('\n\n');
    buffer = frames.pop() || '';

    for (const frame of frames) {
      const lines = frame.split('\n');
      let eventName = 'message';
      const dataLines = [];

      for (const line of lines) {
        if (line.startsWith('event:')) {
          eventName = line.slice(6).trim();
        } else if (line.startsWith('data:')) {
          dataLines.push(line.slice(5).trim());
        }
      }

      if (dataLines.length === 0) continue;
      try {
        const payload = JSON.parse(dataLines.join('\n'));
        onEvent?.(eventName, payload);
      } catch {
        // ignore malformed chunk
      }
    }
  }
}

export async function fetchSessionSummary({ sessionId, messages, modality, mood }) {
  const res = await fetch(`${API_BASE}/chat/summary`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({
      sessionId,
      messages: messages.map((m) => ({ role: m.role, content: m.content })),
      modality,
      mood,
    }),
  });

  if (!res.ok) {
    throw new Error(
      await parseErrorMessage(res, 'Could not generate a session reflection summary.')
    );
  }

  const data = await res.json();
  return data.summary;
}
