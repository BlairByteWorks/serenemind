import { MOOD_LIST } from '@serenemind/shared/session';

export default function MoodCheckIn({ mood, onSelect, compact = false }) {
  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex items-center justify-between">
        <span className="sm-eyebrow text-sm-ink-muted">
          How are you arriving today?
        </span>
        {mood && (
          <button
            type="button"
            onClick={() => onSelect(null)}
            className="text-[11px] font-medium text-sm-ink-muted hover:underline"
          >
            Clear
          </button>
        )}
      </div>
      <div className={`flex flex-wrap ${compact ? 'gap-1.5' : 'gap-2'}`}>
        {MOOD_LIST.map((item) => {
          const selected = mood === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(selected ? null : item.id)}
              className={`${
                compact ? 'px-2.5 py-1 text-xs' : 'px-3.5 py-1.5 text-xs'
              } rounded-full font-medium border transition-all ${
                selected
                  ? 'bg-sm-primary text-sm-primary-ink border-sm-primary'
                  : 'bg-sm-surface text-sm-ink-secondary border-sm-border-strong hover:border-sm-primary'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
