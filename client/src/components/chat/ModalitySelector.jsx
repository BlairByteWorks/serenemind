import { MODALITY_LIST } from '@serenemind/shared/session';
import { HeartHandshake, Compass, Sparkles, Wind } from 'lucide-react';

const ICONS = {
  reflective: HeartHandshake,
  cbt: Sparkles,
  act: Compass,
  grounding: Wind,
};

export default function ModalitySelector({ modality, onChange, layout = 'list' }) {
  if (layout === 'pills') {
    return (
      <div className="flex flex-wrap gap-1.5">
        {MODALITY_LIST.map((item) => {
          const active = modality === item.id;
          const Icon = ICONS[item.id] || HeartHandshake;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChange(item.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                active
                  ? 'bg-sm-primary-soft text-sm-primary border-sm-primary'
                  : 'bg-sm-surface text-sm-ink-secondary border-sm-border'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{item.shortLabel}</span>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      {MODALITY_LIST.map((item) => {
        const active = modality === item.id;
        const Icon = ICONS[item.id] || HeartHandshake;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onChange(item.id)}
            className={`text-left p-3 rounded-xl border transition-all ${
              active
                ? 'bg-sm-primary-soft border-sm-primary'
                : 'bg-sm-surface border-sm-border hover:border-sm-border-strong'
            }`}
          >
            <div className="flex items-center gap-2">
              <Icon
                className={`w-4 h-4 shrink-0 ${
                  active ? 'text-sm-primary' : 'text-sm-ink-muted'
                }`}
              />
              <span
                className={`text-xs font-semibold ${
                  active ? 'text-sm-primary' : 'text-sm-ink'
                }`}
              >
                {item.label}
              </span>
            </div>
            <p className="text-[11px] leading-relaxed mt-1 mb-0 text-sm-ink-muted">
              {item.bestFor}
            </p>
          </button>
        );
      })}
    </div>
  );
}
