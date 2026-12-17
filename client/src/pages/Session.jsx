import { useState, useEffect } from 'react';
import { useSearchParams, useLocation } from 'react-router-dom';
import { AlertCircle, X } from 'lucide-react';
import { MODALITIES, normalizeModality } from '@serenemind/shared/session';
import { useTherapyStream } from '../hooks/useTherapyStream';
import MessageList from '../components/chat/MessageList';
import MessageComposer from '../components/chat/MessageComposer';
import ModalitySelector from '../components/chat/ModalitySelector';
import GroundingDrawer from '../components/chat/GroundingDrawer';
import CrisisBanner from '../components/chat/CrisisBanner';
import SessionSummary from '../components/chat/SessionSummary';
import SessionToolbar from '../components/session/SessionToolbar';
import ClinicalContextPanel from '../components/session/ClinicalContextPanel';
import ConfirmDialog from '../components/ui/ConfirmDialog';

export default function Session({ onPersistSession }) {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const resumedSession = location.state?.resumeSession || null;
  const queryModality = normalizeModality(searchParams.get('modality'));

  const [panelOpen, setPanelOpen] = useState(true);
  const [mobilePanelOpen, setMobilePanelOpen] = useState(false);
  const [groundingOpen, setGroundingOpen] = useState(false);
  const [summaryVisible, setSummaryVisible] = useState(true);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const {
    modality,
    setModality,
    mood,
    setMood,
    ephemeral,
    setEphemeral,
    messages,
    summary,
    isStreaming,
    isSummarizing,
    safety,
    dismissSafety,
    clinicalState,
    engineMeta,
    error,
    sendMessage,
    stopStreaming,
    generateSummary,
    resetSession,
    loadSavedSession,
  } = useTherapyStream({
    initialSession: resumedSession,
    initialModality: queryModality,
    onPersistSession,
  });

  useEffect(() => {
    if (resumedSession) {
      loadSavedSession(resumedSession);
    }
  }, [resumedSession, loadSavedSession]);

  useEffect(() => {
    if (!mobilePanelOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') setMobilePanelOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobilePanelOpen]);

  const activeModality = MODALITIES[modality] || MODALITIES.reflective;

  const handleSummarize = async () => {
    setSummaryVisible(true);
    await generateSummary();
  };

  return (
    <div className="flex flex-1 h-[calc(100vh-5rem)] sm:h-[calc(100vh-5.5rem)] overflow-hidden">
      {/* Main Conversation Column */}
      <section className="flex-1 flex flex-col min-w-0 h-full">
        <SessionToolbar
          modalityLabel={activeModality.label}
          ephemeral={ephemeral}
          engineReady={Boolean(engineMeta)}
          messageCount={messages.length}
          isStreaming={isStreaming}
          isSummarizing={isSummarizing}
          panelOpen={panelOpen}
          onOpenGrounding={() => setGroundingOpen(true)}
          onSummarize={handleSummarize}
          onRequestReset={() => setConfirmResetOpen(true)}
          onToggleDesktopPanel={() => setPanelOpen((v) => !v)}
          onOpenMobilePanel={() => setMobilePanelOpen(true)}
        />

        {/* Mobile Modality Pill Bar */}
        <div className="lg:hidden border-b border-sm-border bg-sm-bg-subtle px-4 py-2 overflow-x-auto">
          <ModalitySelector modality={modality} onChange={setModality} layout="pills" />
        </div>

        {/* Safety & Error Notices */}
        {safety?.triggered && (
          <div className="px-4 sm:px-8 pt-4 max-w-3xl mx-auto w-full">
            <CrisisBanner safety={safety} onDismiss={dismissSafety} compact />
          </div>
        )}

        {error && (
          <div className="px-4 sm:px-8 pt-3 max-w-3xl mx-auto w-full">
            <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-sm-crisis-border bg-sm-crisis-bg text-sm-crisis-ink text-xs">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          </div>
        )}

        {/* Generated Reflection Summary */}
        {summary && summaryVisible && (
          <div className="px-4 sm:px-8 pt-4 max-w-3xl mx-auto w-full">
            <SessionSummary summary={summary} onClose={() => setSummaryVisible(false)} />
          </div>
        )}

        {/* Messages */}
        <MessageList
          messages={messages}
          isStreaming={isStreaming}
          mood={mood}
          onSelectMood={setMood}
          onPromptSelect={sendMessage}
        />

        {/* Composer */}
        <MessageComposer
          isStreaming={isStreaming}
          onSend={sendMessage}
          onStop={stopStreaming}
        />
      </section>

      {/* Desktop Clinical Context Sidebar */}
      {panelOpen && (
        <aside className="hidden lg:flex w-80 shrink-0 border-l border-sm-border bg-sm-bg-subtle p-5 overflow-y-auto sm-scroll flex-col">
          <ClinicalContextPanel
            modality={modality}
            onChangeModality={setModality}
            mood={mood}
            onChangeMood={setMood}
            clinicalState={clinicalState}
            ephemeral={ephemeral}
            onToggleEphemeral={() => setEphemeral((v) => !v)}
            engineMeta={engineMeta}
          />
        </aside>
      )}

      {/* Mobile Clinical Context Drawer */}
      {mobilePanelOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]"
          onClick={() => setMobilePanelOpen(false)}
        >
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Clinical context and privacy controls"
            className="w-full max-w-xs h-full border-l border-sm-border bg-sm-bg-subtle p-5 overflow-y-auto sm-scroll flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-2 border-b border-sm-border">
              <span className="font-display text-sm font-semibold text-sm-ink">
                Session Context &amp; Privacy
              </span>
              <button
                type="button"
                onClick={() => setMobilePanelOpen(false)}
                aria-label="Close context drawer"
                className="p-1.5 rounded-full border border-sm-border bg-sm-surface text-sm-ink-secondary"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <ClinicalContextPanel
              modality={modality}
              onChangeModality={setModality}
              mood={mood}
              onChangeMood={setMood}
              clinicalState={clinicalState}
              ephemeral={ephemeral}
              onToggleEphemeral={() => setEphemeral((v) => !v)}
              engineMeta={engineMeta}
            />
          </aside>
        </div>
      )}

      <GroundingDrawer open={groundingOpen} onClose={() => setGroundingOpen(false)} />

      <ConfirmDialog
        open={confirmResetOpen}
        title="Start a fresh session?"
        description={
          ephemeral
            ? 'Off-the-Record mode is enabled, so this conversation will be cleared permanently.'
            : 'This clears the active conversation view so you can begin a new reflection. Saved entries remain in your local Journal.'
        }
        confirmLabel="Start Fresh"
        onConfirm={resetSession}
        onCancel={() => setConfirmResetOpen(false)}
      />
    </div>
  );
}
