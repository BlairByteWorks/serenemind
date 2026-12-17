const DEFAULT_MAX_RECENT_MESSAGES = 16;

export function buildContextWindow(messages = [], maxRecent = DEFAULT_MAX_RECENT_MESSAGES) {
  const clean = messages
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .map((m) => ({ role: m.role, content: m.content.trim() }))
    .filter((m) => m.content.length > 0);

  if (clean.length <= maxRecent) {
    return {
      rollingSummary: null,
      recentMessages: clean,
    };
  }

  const older = clean.slice(0, clean.length - maxRecent);
  const recentMessages = clean.slice(-maxRecent);

  const olderUserHighlights = older
    .filter((m) => m.role === 'user')
    .slice(-4)
    .map((m) => {
      const snippet = m.content.replace(/\s+/g, ' ').slice(0, 110);
      return snippet.length === 110 ? `${snippet}...` : snippet;
    });

  const rollingSummary =
    olderUserHighlights.length > 0
      ? `Earlier in this session, the patient shared: ${olderUserHighlights.map((s) => `"${s}"`).join('; ')}.`
      : null;

  return {
    rollingSummary,
    recentMessages,
  };
}
