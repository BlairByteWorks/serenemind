const TICKS = Array.from({ length: 60 }, (_, idx) => idx);

export default function BreathPacerRing({
  phaseLabel = 'Ready',
  phaseIndex = 0,
  secondsLeft = 4,
  totalSeconds = 4,
  running = false,
  scale = 1,
}) {
  const radius = 84;
  const circumference = 2 * Math.PI * radius;
  const elapsed = running ? Math.max(0, totalSeconds - secondsLeft + 1) : 0;
  const progress = totalSeconds > 0 ? Math.min(1, elapsed / totalSeconds) : 0;
  const dashOffset = circumference * (1 - progress);

  const phases = [
    { name: 'Inhale', duration: '4s' },
    { name: 'Hold', duration: '4s' },
    { name: 'Exhale', duration: '6s' },
  ];

  return (
    <div className="flex flex-col items-center gap-5 w-full">
      <div className="relative w-56 h-56 flex items-center justify-center">
        <svg viewBox="0 0 220 220" className="w-full h-full" aria-hidden="true">
          {/* 60 hairline precision ticks */}
          {TICKS.map((tick) => {
            const angle = (tick / 60) * Math.PI * 2 - Math.PI / 2;
            const isMajor = tick % 15 === 0;
            const r1 = isMajor ? 99 : 102;
            const r2 = 106;
            const x1 = 110 + Math.cos(angle) * r1;
            const y1 = 110 + Math.sin(angle) * r1;
            const x2 = 110 + Math.cos(angle) * r2;
            const y2 = 110 + Math.sin(angle) * r2;
            return (
              <line
                key={tick}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={isMajor ? 'var(--sm-border-strong)' : 'var(--sm-border)'}
                strokeWidth={isMajor ? '1.5' : '1'}
              />
            );
          })}

          {/* Track circle */}
          <circle
            cx="110"
            cy="110"
            r={radius}
            fill="none"
            stroke="var(--sm-border)"
            strokeWidth="5"
          />

          {/* Active progress arc */}
          <circle
            cx="110"
            cy="110"
            r={radius}
            fill="none"
            stroke={phaseIndex === 2 ? 'var(--sm-clay)' : 'var(--sm-primary)'}
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            transform="rotate(-90 110 110)"
            style={{ transition: 'stroke-dashoffset 850ms linear, stroke 300ms ease' }}
          />
        </svg>

        {/* Inner breath core */}
        <div
          className="absolute w-32 h-32 rounded-full border border-sm-border-strong bg-sm-primary-soft flex flex-col items-center justify-center transition-transform duration-1000 ease-in-out"
          style={{ transform: `scale(${running ? scale : 1})` }}
        >
          <span
            className="font-editorial text-4xl font-medium text-sm-primary"
            style={{ fontVariantNumeric: 'tabular-nums' }}
          >
            {secondsLeft}s
          </span>
          <span className="text-xs font-medium text-sm-ink mt-0.5">
            {running ? phaseLabel : 'Ready'}
          </span>
        </div>
      </div>

      {/* 3-phase cadence indicator */}
      <div className="grid grid-cols-3 gap-2 w-full max-w-xs">
        {phases.map((p, idx) => {
          const active = running && idx === phaseIndex;
          return (
            <div
              key={p.name}
              className={`rounded-xl border px-2.5 py-2 text-center transition-colors ${
                active
                  ? 'border-sm-primary bg-sm-primary-soft'
                  : 'border-sm-border bg-sm-bg'
              }`}
            >
              <div
                className={`font-mono text-[10px] uppercase tracking-wider ${
                  active ? 'text-sm-primary font-semibold' : 'text-sm-ink-muted'
                }`}
              >
                {p.name}
              </div>
              <div className="text-xs font-semibold text-sm-ink mt-0.5">{p.duration}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
