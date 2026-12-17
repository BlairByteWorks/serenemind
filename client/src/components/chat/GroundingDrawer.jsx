import { useState, useEffect } from 'react';
import { Wind, X, Check, Play, Pause, RotateCcw } from 'lucide-react';
import BreathPacerRing from '../graphics/BreathPacerRing';

const BREATH_PHASES = [
  { label: 'Inhale gently', duration: 4, scale: 1.1 },
  { label: 'Hold softly', duration: 4, scale: 1.1 },
  { label: 'Exhale slowly', duration: 6, scale: 0.9 },
];

const SENSORY_STEPS = [
  { count: 5, sense: 'See', prompt: 'Five calm objects or colors in the room around you' },
  { count: 4, sense: 'Feel', prompt: 'Four physical sensations (feet on floor, fabric, air)' },
  { count: 3, sense: 'Hear', prompt: 'Three distinct sounds, near or distant' },
  { count: 2, sense: 'Smell', prompt: 'Two subtle scents in the air right now' },
  { count: 1, sense: 'Steady', prompt: 'One slow exhale, letting your shoulders drop' },
];

export default function GroundingDrawer({ open, onClose }) {
  const [tab, setTab] = useState('breath');
  const [running, setRunning] = useState(false);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(BREATH_PHASES[0].duration);
  const [cycles, setCycles] = useState(0);
  const [checkedSteps, setCheckedSteps] = useState([]);

  useEffect(() => {
    if (!open) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!running || !open) return undefined;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 1) return prev - 1;
        setPhaseIndex((curPhase) => {
          const nextPhase = (curPhase + 1) % BREATH_PHASES.length;
          if (nextPhase === 0) setCycles((c) => c + 1);
          setSecondsLeft(BREATH_PHASES[nextPhase].duration);
          return nextPhase;
        });
        return prev;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [running, open]);

  if (!open) return null;

  const activePhase = BREATH_PHASES[phaseIndex];

  const toggleStep = (count) => {
    setCheckedSteps((prev) =>
      prev.includes(count) ? prev.filter((item) => item !== count) : [...prev, count]
    );
  };

  const resetBreath = () => {
    setRunning(false);
    setPhaseIndex(0);
    setSecondsLeft(BREATH_PHASES[0].duration);
    setCycles(0);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Grounding and nervous-system regulation"
        className="w-full max-w-md h-full border-l border-sm-border bg-sm-surface shadow-sm-lg p-6 flex flex-col gap-5 overflow-y-auto sm-scroll"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Wind className="w-5 h-5 text-sm-primary" />
            <h2 className="font-editorial text-xl font-medium text-sm-ink m-0">
              Grounding &amp; Regulation
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close grounding tools"
            className="p-1.5 rounded-full border border-sm-border text-sm-ink-secondary hover:border-sm-primary"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2 p-1 rounded-full bg-sm-surface-muted">
          <button
            type="button"
            onClick={() => setTab('breath')}
            className={`py-2 rounded-full text-xs font-semibold transition-colors ${
              tab === 'breath' ? 'bg-sm-surface text-sm-primary shadow-sm-sm' : 'text-sm-ink-muted'
            }`}
          >
            4-4-6 Breath Pacer
          </button>
          <button
            type="button"
            onClick={() => setTab('sensory')}
            className={`py-2 rounded-full text-xs font-semibold transition-colors ${
              tab === 'sensory' ? 'bg-sm-surface text-sm-primary shadow-sm-sm' : 'text-sm-ink-muted'
            }`}
          >
            5-4-3-2-1 Reset
          </button>
        </div>

        {tab === 'breath' ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center gap-5 py-2">
            <p className="text-xs leading-relaxed text-sm-ink-secondary max-w-xs m-0">
              A longer exhale cues your vagus nerve to settle. Follow the precision ring at a
              comfortable pace.
            </p>

            <BreathPacerRing
              phaseLabel={activePhase.label}
              phaseIndex={phaseIndex}
              secondsLeft={secondsLeft}
              totalSeconds={activePhase.duration}
              running={running}
              scale={activePhase.scale}
            />

            <div className="font-mono text-xs text-sm-ink-muted">
              Completed cycles: <strong className="text-sm-ink">{cycles}</strong>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setRunning((r) => !r)}
                className="sm-btn-primary px-6 py-2.5 text-xs"
              >
                {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>{running ? 'Pause' : 'Start Breathing'}</span>
              </button>
              <button
                type="button"
                onClick={resetBreath}
                className="sm-btn-secondary px-4 py-2.5 text-xs"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            <p className="text-xs leading-relaxed text-sm-ink-secondary m-0">
              Tap each sensory anchor as you notice it in your physical space right now.
            </p>
            {SENSORY_STEPS.map((step) => {
              const done = checkedSteps.includes(step.count);
              return (
                <button
                  key={step.count}
                  type="button"
                  onClick={() => toggleStep(step.count)}
                  className={`p-3.5 rounded-2xl border text-left flex items-start gap-3 transition-colors ${
                    done
                      ? 'bg-sm-primary-soft border-sm-primary'
                      : 'bg-sm-bg border-sm-border hover:border-sm-border-strong'
                  }`}
                >
                  <div
                    className={`w-7 h-7 rounded-full shrink-0 flex items-center justify-center text-xs font-bold border ${
                      done
                        ? 'bg-sm-primary text-sm-primary-ink border-sm-primary'
                        : 'bg-sm-surface text-sm-primary border-sm-border-strong'
                    }`}
                  >
                    {done ? <Check className="w-3.5 h-3.5" /> : step.count}
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-sm-ink">
                      {step.count} — {step.sense}
                    </div>
                    <div className="text-xs mt-0.5 leading-relaxed text-sm-ink-secondary">
                      {step.prompt}
                    </div>
                  </div>
                </button>
              );
            })}
            {checkedSteps.length > 0 && (
              <button
                type="button"
                onClick={() => setCheckedSteps([])}
                className="text-xs font-medium self-start mt-1 text-sm-ink-muted hover:underline"
              >
                Clear sensory checklist
              </button>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
