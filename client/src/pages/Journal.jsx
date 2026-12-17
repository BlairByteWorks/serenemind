import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  Trash2,
  Download,
  FileText,
  ArrowUpRight,
  MessageSquarePlus,
  Search,
  Eye,
} from 'lucide-react';
import { MODALITIES, MODALITY_LIST, MOODS, MOOD_LIST } from '@serenemind/shared/session';
import EditorialBanner from '../components/layout/EditorialBanner';
import JournalReaderDrawer from '../components/journal/JournalReaderDrawer';
import ConfirmDialog from '../components/ui/ConfirmDialog';

export default function Journal({
  user,
  sessions,
  onDeleteSession,
  onWipeAll,
  onExportJson,
  onExportMarkdown,
  onExportSingleMarkdown,
}) {
  const baseUrl = import.meta.env.BASE_URL;
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [modalityFilter, setModalityFilter] = useState('all');
  const [moodFilter, setMoodFilter] = useState('all');
  const [readingSession, setReadingSession] = useState(null);
  const [confirmWipeOpen, setConfirmWipeOpen] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState(null);

  const filteredSessions = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sessions.filter((item) => {
      if (modalityFilter !== 'all' && item.modality !== modalityFilter) return false;
      if (moodFilter !== 'all' && item.mood !== moodFilter) return false;
      if (!q) return true;
      const headline = item.summary?.headline || '';
      const nextStep = item.summary?.gentleNextStep || '';
      const themes = (item.summary?.keyThemes || []).join(' ');
      const transcript = (item.messages || []).map((m) => m.content).join(' ');
      return `${headline} ${nextStep} ${themes} ${transcript}`.toLowerCase().includes(q);
    });
  }, [sessions, query, modalityFilter, moodFilter]);

  const totalMessages = sessions.reduce((sum, s) => sum + (s.messages?.length || 0), 0);
  const totalSummaries = sessions.filter((s) => Boolean(s.summary)).length;

  const handleResume = (record) => {
    navigate('/chat', { state: { resumeSession: record } });
  };

  return (
    <main className="flex-1 flex flex-col">
      <EditorialBanner
        eyebrow="Private Vault"
        title="Your Journal"
        subtitle={
          user ? (
            <span>Encrypted sync active for {user.name}.</span>
          ) : (
            <span>
              Saved privately on this device ·{' '}
              <Link to="/signup" className="text-white underline hover:opacity-90">
                Sign in to sync
              </Link>
            </span>
          )
        }
        imageSrc={`${baseUrl}images/journal-reflection.jpg`}
        imageAlt="Open cream cotton-paper journal with brass pen and eucalyptus on pale oak"
        actions={
          <>
            {sessions.length > 0 && (
              <>
                <button
                  type="button"
                  onClick={onExportMarkdown}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium text-white border border-white/30 bg-black/25 backdrop-blur-md hover:bg-black/40 transition-colors"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Markdown</span>
                </button>
                <button
                  type="button"
                  onClick={onExportJson}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium text-white border border-white/30 bg-black/25 backdrop-blur-md hover:bg-black/40 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>JSON</span>
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmWipeOpen(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium text-[#ffd7cd] border border-[#c96953]/70 bg-[#2a1815]/75 backdrop-blur-md hover:bg-[#2a1815] transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Wipe</span>
                </button>
              </>
            )}
            <Link
              to="/chat"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-semibold no-underline bg-[#f8f7f3] text-[#16241f] hover:bg-white transition-colors"
            >
              <MessageSquarePlus className="w-3.5 h-3.5" />
              <span>New Session</span>
            </Link>
          </>
        }
      />

      <section className="w-full bg-sm-bg-subtle border-t border-sm-border flex-1">
        <div className="sm-shell py-8 lg:py-10">
          {sessions.length === 0 ? (
            <div className="sm-card rounded-3xl p-12 text-center flex flex-col items-center gap-4 max-w-xl mx-auto">
              <div className="w-11 h-11 rounded-2xl flex items-center justify-center bg-sm-primary-soft text-sm-primary">
                <BookOpen className="w-5 h-5" />
              </div>
              <h2 className="font-editorial text-2xl font-normal text-sm-ink m-0">
                No saved reflections yet
              </h2>
              <p className="text-sm max-w-sm m-0 text-sm-ink-secondary">
                Conversations outside Off-the-Record mode appear here automatically.
              </p>
              <Link to="/chat" className="sm-btn-primary px-6 py-2.5 text-xs no-underline mt-1">
                Start a Session
              </Link>
            </div>
          ) : (
            <>
              {/* Consolidated Stats + Search & Filter Bar */}
              <div className="sm-card rounded-2xl p-4 sm:p-5 mb-6 flex flex-col gap-4">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-5 text-xs text-sm-ink-secondary">
                    <span>
                      <strong className="font-editorial text-xl font-medium text-sm-ink mr-1.5">
                        {sessions.length}
                      </strong>
                      {sessions.length === 1 ? 'Reflection' : 'Reflections'}
                    </span>
                    <span className="text-sm-border-strong">·</span>
                    <span>
                      <strong className="font-editorial text-xl font-medium text-sm-ink mr-1.5">
                        {totalMessages}
                      </strong>
                      Messages
                    </span>
                    <span className="text-sm-border-strong">·</span>
                    <span>
                      <strong className="font-editorial text-xl font-medium text-sm-primary mr-1.5">
                        {totalSummaries}
                      </strong>
                      Summaries
                    </span>
                  </div>

                  <div className="relative w-full md:w-72">
                    <Search className="w-4 h-4 text-sm-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="search"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search reflections..."
                      aria-label="Search saved sessions"
                      className="w-full pl-10 pr-4 py-2 rounded-full border border-sm-border-strong bg-sm-bg text-xs text-sm-ink placeholder:text-sm-ink-muted outline-none focus:border-sm-primary"
                    />
                  </div>
                </div>

                <div className="pt-3 border-t border-sm-border flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setModalityFilter('all')}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                        modalityFilter === 'all'
                          ? 'bg-sm-primary text-sm-primary-ink border-sm-primary'
                          : 'bg-sm-bg text-sm-ink-secondary border-sm-border'
                      }`}
                    >
                      All
                    </button>
                    {MODALITY_LIST.map((mod) => (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => setModalityFilter(mod.id)}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                          modalityFilter === mod.id
                            ? 'bg-sm-primary text-sm-primary-ink border-sm-primary'
                            : 'bg-sm-bg text-sm-ink-secondary border-sm-border'
                        }`}
                      >
                        {mod.shortLabel}
                      </button>
                    ))}
                  </div>

                  <select
                    value={moodFilter}
                    onChange={(e) => setMoodFilter(e.target.value)}
                    aria-label="Filter by check-in mood"
                    className="px-3 py-1.5 rounded-full border border-sm-border-strong bg-sm-bg text-xs text-sm-ink-secondary outline-none focus:border-sm-primary"
                  >
                    <option value="all">All Moods</option>
                    {MOOD_LIST.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {filteredSessions.length === 0 ? (
                <div className="sm-card rounded-2xl p-10 text-center flex flex-col items-center gap-3">
                  <p className="text-sm text-sm-ink-secondary m-0">No matching reflections.</p>
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      setModalityFilter('all');
                      setMoodFilter('all');
                    }}
                    className="sm-btn-secondary px-4 py-1.5 text-xs"
                  >
                    Clear Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                  {filteredSessions.map((item) => {
                    const modalityLabel = MODALITIES[item.modality]?.shortLabel || 'Reflective';
                    const moodLabel = item.mood && MOODS[item.mood] ? MOODS[item.mood].label : null;
                    const firstUserMsg = item.messages?.find((m) => m.role === 'user')?.content || '';
                    const title =
                      item.summary?.headline || firstUserMsg.slice(0, 64) || 'Private Reflection';

                    return (
                      <article
                        key={item.id}
                        className="sm-card rounded-2xl p-6 flex flex-col justify-between gap-4"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-sm-primary-soft text-sm-primary">
                                {modalityLabel}
                              </span>
                              {moodLabel && (
                                <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-sm-clay-soft text-sm-clay">
                                  {moodLabel}
                                </span>
                              )}
                            </div>
                            <span className="text-[11px] text-sm-ink-muted">
                              {item.updatedAt || item.createdAt
                                ? new Date(item.updatedAt || item.createdAt).toLocaleDateString([], {
                                    month: 'short',
                                    day: 'numeric',
                                  })
                                : 'Recent'}
                            </span>
                          </div>

                          <h2 className="font-editorial text-xl font-medium text-sm-ink m-0 mb-2">
                            {title}
                          </h2>

                          <p className="text-xs leading-relaxed text-sm-ink-secondary m-0 line-clamp-2">
                            {item.summary?.gentleNextStep || firstUserMsg}
                          </p>
                        </div>

                        <div className="pt-3.5 border-t border-sm-border flex items-center justify-between gap-2 flex-wrap">
                          <span className="text-[11px] text-sm-ink-muted">
                            {item.messages?.length || 0} messages
                          </span>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setPendingDeleteId(item.id)}
                              aria-label="Delete session"
                              className="p-2 rounded-full border border-sm-border text-sm-ink-muted hover:text-sm-crisis-ink hover:border-sm-crisis-border transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setReadingSession(item)}
                              className="sm-btn-secondary px-3 py-1.5 text-xs"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              <span>Read</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleResume(item)}
                              className="sm-btn-secondary px-3.5 py-1.5 text-xs"
                            >
                              <span>Continue</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      <JournalReaderDrawer
        session={readingSession}
        onClose={() => setReadingSession(null)}
        onContinue={(record) => {
          setReadingSession(null);
          handleResume(record);
        }}
        onExportMarkdown={onExportSingleMarkdown}
      />

      <ConfirmDialog
        open={confirmWipeOpen}
        tone="danger"
        title="Wipe all saved reflections?"
        description={`This permanently removes all ${sessionCountDisplay(sessions.length)}.`}
        confirmLabel="Wipe Everything"
        onConfirm={onWipeAll}
        onCancel={() => setConfirmWipeOpen(false)}
      />

      <ConfirmDialog
        open={Boolean(pendingDeleteId)}
        tone="danger"
        title="Delete this reflection?"
        description="This entry will be permanently removed from your journal."
        confirmLabel="Delete Entry"
        onConfirm={() => {
          if (pendingDeleteId) onDeleteSession(pendingDeleteId);
          setPendingDeleteId(null);
        }}
        onCancel={() => setPendingDeleteId(null)}
      />
    </main>
  );
}

function sessionCountDisplay(count) {
  return `${count} saved reflection ${count === 1 ? 'entry' : 'entries'}`;
}
