import {
  Wind,
  BookOpenCheck,
  RotateCcw,
  EyeOff,
  PanelRightOpen,
  PanelRightClose,
  SlidersHorizontal,
} from 'lucide-react';

export default function SessionToolbar({
  modalityLabel,
  ephemeral,
  engineReady,
  messageCount,
  isStreaming,
  isSummarizing,
  panelOpen,
  onOpenGrounding,
  onSummarize,
  onRequestReset,
  onToggleDesktopPanel,
  onOpenMobilePanel,
}) {
  return (
    <div className="border-b border-sm-border bg-sm-surface px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3 flex-wrap">
      <div className="flex items-center gap-2 min-w-0">
        <span className="text-xs font-semibold px-3 py-1 rounded-full truncate bg-sm-primary-soft text-sm-primary">
          {modalityLabel}
        </span>

        {ephemeral && (
          <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-full bg-sm-clay-soft text-sm-clay">
            <EyeOff className="w-3 h-3" />
            Off-the-Record
          </span>
        )}

        <span
          className="hidden sm:inline-flex items-center gap-1.5 text-[11px] text-sm-ink-muted ml-1"
          title={engineReady ? 'Connected to therapy service' : 'Connecting'}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              engineReady ? 'bg-sm-primary' : 'bg-sm-clay'
            }`}
          />
          {engineReady ? 'Private session' : 'Connecting'}
        </span>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onOpenGrounding}
          className="sm-btn-secondary px-3 py-1.5 text-xs"
        >
          <Wind className="w-3.5 h-3.5 text-sm-primary" />
          <span className="hidden sm:inline">Grounding</span>
        </button>

        {messageCount >= 2 && (
          <button
            type="button"
            onClick={onSummarize}
            disabled={isSummarizing || isStreaming}
            className="sm-btn-secondary px-3 py-1.5 text-xs"
          >
            <BookOpenCheck className="w-3.5 h-3.5 text-sm-clay" />
            <span className="hidden sm:inline">
              {isSummarizing ? 'Summarizing...' : 'Reflect Summary'}
            </span>
          </button>
        )}

        {messageCount > 0 && (
          <button
            type="button"
            onClick={onRequestReset}
            title="Start a fresh session"
            aria-label="Start a fresh session"
            className="p-2 rounded-full border border-sm-border text-sm-ink-secondary hover:border-sm-primary hover:text-sm-primary transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        )}

        <button
          type="button"
          onClick={onOpenMobilePanel}
          aria-label="Open clinical context and privacy controls"
          className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-sm-border text-xs font-medium text-sm-ink-secondary hover:border-sm-primary"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span>Context</span>
        </button>

        <button
          type="button"
          onClick={onToggleDesktopPanel}
          aria-label="Toggle clinical context panel"
          className="hidden lg:inline-flex p-2 rounded-full border border-sm-border text-sm-ink-secondary hover:border-sm-primary transition-colors"
        >
          {panelOpen ? (
            <PanelRightClose className="w-4 h-4" />
          ) : (
            <PanelRightOpen className="w-4 h-4" />
          )}
        </button>
      </div>
    </div>
  );
}
