import { useState, useCallback, useEffect, useRef } from 'react';
import { MODALITIES, MOODS } from '@serenemind/shared/session';
import {
  deleteRemoteJournalEntry,
  deleteRemoteSession,
  fetchRemoteJournal,
  saveRemoteJournalEntry,
  syncRemoteJournal,
  wipeRemoteJournal,
} from '../services/apiClient';

const VAULT_KEY = 'serenemind_journal_vault_v2';

function readVault() {
  try {
    const raw = localStorage.getItem(VAULT_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeVault(records) {
  try {
    localStorage.setItem(VAULT_KEY, JSON.stringify(records));
  } catch {
    // ignore quota errors
  }
}

function clearVault() {
  try {
    localStorage.removeItem(VAULT_KEY);
  } catch {
    // ignore
  }
}

function formatSessionAsMarkdown(session) {
  const modalityLabel = MODALITIES[session.modality]?.label || 'Reflective Listening';
  const moodLabel = session.mood && MOODS[session.mood] ? MOODS[session.mood].label : 'Not logged';
  const dateLabel = new Date(session.updatedAt || session.createdAt || Date.now()).toLocaleString();
  const title = session.summary?.headline || 'Private Reflection';

  const lines = [
    `# ${title}`,
    '',
    `- **Date:** ${dateLabel}`,
    `- **Modality:** ${modalityLabel}`,
    `- **Check-in Mood:** ${moodLabel}`,
    '',
  ];

  if (session.summary) {
    lines.push('## Reflection Summary', '');
    if (session.summary.keyThemes?.length) {
      lines.push(`**Themes:** ${session.summary.keyThemes.join(', ')}`, '');
    }
    if (session.summary.helpfulReframes?.length) {
      lines.push('**Grounded Perspectives:**');
      session.summary.helpfulReframes.forEach((item) => lines.push(`- ${item}`));
      lines.push('');
    }
    if (session.summary.gentleNextStep) {
      lines.push(`**Gentle Next Step:** ${session.summary.gentleNextStep}`, '');
    }
    if (session.summary.closingNote) {
      lines.push(`> ${session.summary.closingNote}`, '');
    }
  }

  if (session.messages?.length) {
    lines.push('## Transcript', '');
    session.messages.forEach((msg) => {
      const speaker = msg.role === 'user' ? 'You' : 'SereneMind';
      lines.push(`### ${speaker}`);
      lines.push(msg.content || '', '');
    });
  }

  return lines.join('\n');
}

function triggerDownload(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export function useSessionStore({ user = null } = {}) {
  const [sessions, setSessions] = useState(() => readVault());
  const prevUserIdRef = useRef(null);

  useEffect(() => {
    const userId = user?.id || null;
    const prevUserId = prevUserIdRef.current;
    prevUserIdRef.current = userId;

    if (!userId) {
      if (prevUserId) {
        setSessions(readVault());
      }
      return undefined;
    }

    let active = true;
    const guestSessions = readVault();

    const loadRemote =
      guestSessions.length > 0
        ? syncRemoteJournal(guestSessions).then((merged) => {
            clearVault();
            return merged;
          })
        : fetchRemoteJournal();

    loadRemote
      .then((remoteSessions) => {
        if (active) setSessions(remoteSessions);
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, [user?.id]);

  useEffect(() => {
    if (!user) {
      writeVault(sessions);
    }
  }, [sessions, user]);

  const saveSessionRecord = useCallback(
    (record) => {
      if (!record || !record.id || record.ephemeral) return;
      const updated = {
        ...record,
        updatedAt: new Date().toISOString(),
      };

      setSessions((prev) => {
        const idx = prev.findIndex((item) => item.id === record.id);
        if (idx === -1) {
          return [updated, ...prev].slice(0, 30);
        }
        const next = [...prev];
        next[idx] = { ...next[idx], ...updated };
        return next;
      });

      if (user) {
        saveRemoteJournalEntry(updated);
      }
    },
    [user]
  );

  const deleteSessionRecord = useCallback(
    (id) => {
      const target = sessions.find((item) => item.id === id);
      setSessions((prev) => prev.filter((item) => item.id !== id));
      deleteRemoteSession(target?.remoteSessionId || id);
      if (user) {
        deleteRemoteJournalEntry(id);
      }
    },
    [sessions, user]
  );

  const wipeAllSessions = useCallback(() => {
    sessions.forEach((s) => deleteRemoteSession(s.remoteSessionId || s.id));
    setSessions([]);
    if (user) {
      wipeRemoteJournal();
    } else {
      clearVault();
    }
  }, [sessions, user]);

  const exportSessionsJson = useCallback(() => {
    triggerDownload(
      JSON.stringify({ exportedAt: new Date().toISOString(), sessions }, null, 2),
      `serenemind-journal-${new Date().toISOString().slice(0, 10)}.json`,
      'application/json'
    );
  }, [sessions]);

  const exportSessionsMarkdown = useCallback(() => {
    const header = `# SereneMind Private Journal Export\nExported: ${new Date().toLocaleString()}\n\n---\n\n`;
    const body = sessions.map(formatSessionAsMarkdown).join('\n---\n\n');
    triggerDownload(
      `${header}${body}`,
      `serenemind-journal-${new Date().toISOString().slice(0, 10)}.md`,
      'text/markdown;charset=utf-8'
    );
  }, [sessions]);

  const exportSingleSessionMarkdown = useCallback((session) => {
    if (!session) return;
    const dateStamp = new Date(session.updatedAt || Date.now()).toISOString().slice(0, 10);
    triggerDownload(
      formatSessionAsMarkdown(session),
      `serenemind-reflection-${dateStamp}.md`,
      'text/markdown;charset=utf-8'
    );
  }, []);

  return {
    sessions,
    saveSessionRecord,
    deleteSessionRecord,
    wipeAllSessions,
    exportSessionsJson,
    exportSessionsMarkdown,
    exportSingleSessionMarkdown,
  };
}
