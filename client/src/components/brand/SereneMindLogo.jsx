export function SereneMindMark({ size = 34, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="14" fill="var(--sm-primary)" />
      <rect
        x="5.5"
        y="5.5"
        width="53"
        height="53"
        rx="10"
        stroke="var(--sm-primary-ink)"
        strokeOpacity="0.16"
        strokeWidth="1"
      />
      <path
        d="M16 37C16 28.163 23.163 21 32 21C40.837 21 48 28.163 48 37"
        stroke="var(--sm-primary-ink)"
        strokeOpacity="0.94"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M22.5 39C22.5 33.753 26.753 29.5 32 29.5C37.247 29.5 41.5 33.753 41.5 39"
        stroke="var(--sm-primary-ink)"
        strokeOpacity="0.56"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <line
        x1="19"
        y1="45"
        x2="45"
        y2="45"
        stroke="var(--sm-primary-ink)"
        strokeOpacity="0.45"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <circle cx="32" cy="39" r="3.5" fill="var(--sm-clay)" />
    </svg>
  );
}

export default function SereneMindLogo({ variant = 'full', size = 'md', showTagline = false }) {
  const markSize = size === 'sm' ? 28 : size === 'lg' ? 42 : 34;
  const textSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-[21px]';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <SereneMindMark size={markSize} className="shrink-0" />
      {variant === 'full' && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-editorial font-medium tracking-[-0.02em] text-sm-ink ${textSize}`}
          >
            Serene<span className="text-sm-primary">Mind</span>
          </span>
          {showTagline && (
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] mt-1 font-medium text-sm-ink-muted">
              Private Therapy Sanctuary
            </span>
          )}
        </span>
      )}
    </span>
  );
}
