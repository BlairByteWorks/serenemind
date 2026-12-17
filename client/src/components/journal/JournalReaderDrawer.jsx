import { useEffect } from 'react';
import { X, ArrowUpRight, FileText, Sparkles, Compass } from 'lucide-react';
import { MODALITIES, MOODS } from '@serenemind/shared/session';

export default function JournalReaderDrawer({
  session,
  onClose,
  onContinue,
  onExportMarkdown,
}) {
  useEffect(() => {
    if (!session) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [session, onClose]);

  if (!session) return null;

  const modalityLabel = MODALITIES[session.modality]?.label || 'Reflective Listening';
  const moodLabel = session.mood && MOODS[session.mood] ? MOODS[session.mood].label : null;
  const firstUserMsg = session.messages?.find((m) => m.role === 'user')?.content || '';
  const title = session.summary?.headline || firstUserMsg.slice(0, 72) || 'Private Reflection';

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl h-full border-l border-sm-border bg-sm-surface shadow-sm-lg flex flex-col"
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-sm-border bg-sm-bg-subtle flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-sm-primary-soft text-sm-primary">
                {modalityLabel}
              </span>
              {moodLabel && (
                <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-sm-clay-soft text-sm-clay">
                  {moodLabel}
                </span>
              )}
              <span className="font-mono text-[11px] text-sm-ink-muted">
                {session.updatedAt || session.createdAt
                  ? new Date(session.updatedAt || session.createdAt).toLocaleDateString([], {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })
                  : 'Recent'}
              </span>
            </div>
            <h2 className="font-editorial text-2xl font-medium text-sm-ink m-0">{title}</h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close reflection reader"
            className="p-2 rounded-full border border-sm-border bg-sm-surface text-sm-ink-secondary hover:border-sm-primary shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto sm-scroll p-6 flex flex-col gap-6">
          {session.summary && (
            <section className="rounded-2xl border border-sm-border bg-sm-bg p-5 flex flex-col gap-4">
              <span className="sm-eyebrow text-sm-primary">Structured Takeaways</span>

              {session.summary.keyThemes?.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {session.summary.keyThemes.map((theme) => (
                    <span
                      key={theme}
                      className="text-[11px] px-2.5 py-0.5 rounded-full border border-sm-border bg-sm-surface text-sm-ink-secondary"
                    >
                      {theme}
                    </span>
                  ))}
                </div>
              )}

              {session.summary.helpfulReframes?.length > 0 && (
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-sm-primary mb-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Grounded Perspectives</span>
                  </div>
                  <ul className="m-0 pl-4 flex flex-col gap-1 text-xs leading-relaxed text-sm-ink-secondary">
                    {session.summary.helpfulReframes.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {session.summary.gentleNextStep && (
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-sm-clay mb-1">
                    <Compass className="w-3.5 h-3.5" />
                    <span>Gentle Next Step</span>
                  </div>
                  <p className="text-xs leading-relaxed text-sm-ink-secondary m-0">
                    {session.summary.gentleNextStep}
                  </p>
                </div>
              )}

              {session.summary.closingNote && (
                <p className="font-editorial italic text-sm text-sm-ink-secondary m-0 pt-2 border-t border-sm-border">
                  “{session.summary.closingNote}”
                </p>
              )}
            </section>
          )}

          <section className="flex flex-col gap-3">
            <span className="sm-eyebrow text-sm-ink-muted">
              Conversation Transcript ({session.messages?.length || 0} messages)
            </span>
            <div className="flex flex-col gap-3">
              {(session.messages || []).map((msg) => {
                const isUser = msg.role === 'user';
                return (
                  <div
                    key={msg.id}
                    className={`rounded-2xl p-4 text-sm leading-relaxed whitespace-pre-wrap ${
                      isUser
                        ? 'bg-sm-primary-soft text-sm-ink ml-6 border border-sm-border'
                        : 'bg-sm-bg border border-sm-border text-sm-ink mr-6'
                    }`}
                  >
                    <div className="font-mono text-[10px] uppercase tracking-wider text-sm-ink-muted mb-1">
                      {isUser ? 'You' : 'SereneMind'}
                    </div>
                    {msg.content}
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-sm-border bg-sm-bg-subtle flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onExportMarkdown(session)}
            className="sm-btn-secondary px-4 py-2 text-xs"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Export Markdown</span>
          </button>
          <button
            type="button"
            onClick={() => onContinue(session)}
            className="sm-btn-primary px-5 py-2 text-xs"
          >
            <span>Continue in Session</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </aside>
    </div>
  );
}
