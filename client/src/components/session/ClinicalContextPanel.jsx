import { Cpu, EyeOff } from 'lucide-react';
import ModalitySelector from '../chat/ModalitySelector';
import MoodCheckIn from '../chat/MoodCheckIn';

const PHASES = [
  { id: 'opening', label: 'Opening', full: 'Opening' },
  { id: 'exploration', label: 'Explore', full: 'Exploration' },
  { id: 'deepening', label: 'Deepen', full: 'Deepening' },
  { id: 'integration', label: 'Integrate', full: 'Integration' },
];

export default function ClinicalContextPanel({
  modality,
  onChangeModality,
  mood,
  onChangeMood,
  clinicalState,
  ephemeral,
  onToggleEphemeral,
  engineMeta,
}) {
  const activePhaseIdx = Math.max(
    0,
    PHASES.findIndex((p) => p.id === (clinicalState?.phase || 'opening'))
  );
  const activePhase = PHASES[activePhaseIdx] || PHASES[0];
  const themes = clinicalState?.themes || [];
  const cognitivePatterns = clinicalState?.cognitivePatterns || [];

  return (
    <div className="flex flex-col gap-5 flex-1">
      <div>
        <div className="sm-eyebrow text-sm-ink-muted mb-2.5">Approach</div>
        <ModalitySelector modality={modality} onChange={onChangeModality} />
      </div>

      <div className="p-4 rounded-2xl border border-sm-border bg-sm-surface flex flex-col gap-3">
        <MoodCheckIn mood={mood} onSelect={onChangeMood} compact />
      </div>

      {/* Session Context */}
      <div className="p-4 rounded-2xl border border-sm-border bg-sm-surface flex flex-col gap-3.5">
        <div className="flex items-center justify-between gap-2">
          <span className="sm-eyebrow text-sm-ink-muted">Session Flow</span>
          <span className="text-[11px] font-semibold text-sm-primary">{activePhase.full}</span>
        </div>

        <div className="grid grid-cols-4 gap-1.5">
          {PHASES.map((phase, idx) => {
            const reached = idx <= activePhaseIdx;
            const current = idx === activePhaseIdx;
            return (
              <div key={phase.id} className="flex flex-col gap-1">
                <div
                  className={`h-1.5 rounded-full ${
                    current
                      ? 'bg-sm-clay'
                      : reached
                      ? 'bg-sm-primary'
                      : 'bg-sm-surface-muted'
                  }`}
                />
                <span
                  className={`text-[10px] truncate ${
                    current ? 'text-sm-ink font-semibold' : 'text-sm-ink-muted'
                  }`}
                >
                  {phase.label}
                </span>
              </div>
            );
          })}
        </div>

        {themes.length > 0 && (
          <div className="pt-2 border-t border-sm-border flex flex-col gap-1.5">
            <span className="text-[11px] font-medium text-sm-ink-muted">Themes</span>
            <div className="flex flex-wrap gap-1.5">
              {themes.map((theme) => (
                <span
                  key={theme}
                  className="text-[11px] px-2.5 py-0.5 rounded-full bg-sm-primary-soft text-sm-primary"
                >
                  {theme}
                </span>
              ))}
            </div>
          </div>
        )}

        {cognitivePatterns.length > 0 && (
          <div className="pt-2 border-t border-sm-border flex flex-col gap-1.5">
            <span className="text-[11px] font-medium text-sm-ink-muted">Thought Loops</span>
            <div className="flex flex-wrap gap-1.5">
              {cognitivePatterns.map((pattern) => (
                <span
                  key={pattern}
                  className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-sm-clay-soft text-sm-clay"
                >
                  {pattern}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Off-the-Record Privacy Toggle */}
      <div className="p-4 rounded-2xl border border-sm-border bg-sm-surface flex items-start justify-between gap-3">
        <div>
          <div className="text-xs font-semibold text-sm-ink flex items-center gap-1.5">
            <EyeOff className="w-3.5 h-3.5 text-sm-clay" />
            <span>Off-the-Record</span>
          </div>
          <p className="text-[11px] leading-relaxed text-sm-ink-muted mt-1 mb-0">
            Nothing saved locally or in session memory.
          </p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={ephemeral}
          aria-label="Toggle Off-the-Record Mode"
          onClick={onToggleEphemeral}
          className={`w-10 h-6 rounded-full p-0.5 transition-colors shrink-0 mt-0.5 ${
            ephemeral ? 'bg-sm-clay' : 'bg-sm-border-strong'
          }`}
        >
          <span
            className="block w-5 h-5 rounded-full bg-white transition-transform"
            style={{ transform: ephemeral ? 'translateX(16px)' : 'translateX(0)' }}
          />
        </button>
      </div>

      {/* Engine Status */}
      <div className="mt-auto p-3.5 rounded-2xl border border-sm-border bg-sm-surface-muted flex items-center gap-2.5 text-[11px] text-sm-ink-secondary">
        <Cpu className="w-4 h-4 shrink-0 text-sm-primary" />
        <div className="min-w-0">
          <div className="font-semibold text-sm-ink truncate">
            {engineMeta?.providerLabel || 'SereneMind Clinical Engine'}
          </div>
          <div className="opacity-80 truncate">
            {engineMeta?.liveLLMConnected ? engineMeta.model : 'Local clinical engine'}
          </div>
        </div>
      </div>
    </div>
  );
}
