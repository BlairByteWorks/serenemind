import { BookOpenCheck, Sparkles, Compass, X } from 'lucide-react';

export default function SessionSummary({ summary, onClose }) {
  if (!summary) return null;

  return (
    <div className="rounded-2xl border border-sm-border-strong bg-sm-surface shadow-sm-md p-5 sm:p-6 flex flex-col gap-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-full flex items-center justify-center bg-sm-primary-soft text-sm-primary">
            <BookOpenCheck className="w-4 h-4" />
          </div>
          <div>
            <div className="sm-eyebrow text-sm-ink-muted">Session Reflection Summary</div>
            <h3 className="font-editorial text-xl font-medium text-sm-ink m-0 mt-0.5">
              {summary.headline}
            </h3>
          </div>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close summary"
            className="p-1.5 rounded-full text-sm-ink-muted hover:text-sm-ink"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-sm-primary-soft text-sm-primary">
          {summary.modality}
        </span>
        {summary.startingMood && (
          <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-sm-clay-soft text-sm-clay">
            Check-in: {summary.startingMood}
          </span>
        )}
        {summary.keyThemes?.map((theme) => (
          <span
            key={theme}
            className="text-[11px] font-medium px-2.5 py-1 rounded-full border border-sm-border text-sm-ink-secondary"
          >
            {theme}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        <div className="p-4 rounded-xl bg-sm-bg">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-sm-primary mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Grounded Perspectives</span>
          </div>
          <ul className="m-0 pl-4 flex flex-col gap-1.5 text-xs leading-relaxed text-sm-ink-secondary">
            {summary.helpfulReframes?.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="p-4 rounded-xl bg-sm-bg">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-sm-clay mb-2">
            <Compass className="w-3.5 h-3.5" />
            <span>Gentle Next Step</span>
          </div>
          <p className="text-xs leading-relaxed text-sm-ink-secondary m-0">
            {summary.gentleNextStep}
          </p>
        </div>
      </div>

      <p className="font-editorial italic text-sm text-sm-ink-secondary m-0">
        “{summary.closingNote}”
      </p>
    </div>
  );
}
