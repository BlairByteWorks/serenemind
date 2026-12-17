import { useState } from 'react';
import { PhoneCall, ExternalLink, ShieldAlert, X } from 'lucide-react';
import {
  CRISIS_REGIONS,
  CRISIS_RESOURCES,
  FEATURED_GLOBAL_RESOURCES,
} from '@serenemind/shared/crisis';

export default function CrisisBanner({ safety, onDismiss, compact = false }) {
  const [region, setRegion] = useState('all');
  const isAcute = safety?.level === 'crisis';

  const sourceList = safety?.resources?.length ? safety.resources : CRISIS_RESOURCES;

  const visibleResources =
    region === 'all'
      ? safety?.resources?.length
        ? sourceList.filter((item) =>
            ['1199', '+254 722 178 177', '0800 567 567', '0800 800 2000', 'findahelpline.com', '988'].some(
              (needle) => item.contact.includes(needle)
            )
          )
        : FEATURED_GLOBAL_RESOURCES
      : sourceList.filter((item) => item.regionGroup === region);

  return (
    <div
      role="alert"
      className={`rounded-2xl border border-sm-crisis-border bg-sm-crisis-bg text-sm-crisis-ink max-h-[84vh] overflow-y-auto sm-scroll ${
        compact ? 'p-4' : 'p-5 sm:p-6'
      } transition-all`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-display font-semibold text-sm m-0">
              {isAcute
                ? 'Immediate Live Human Support Is Available Right Now'
                : '24/7 Crisis & Mental Health Helplines'}
            </h3>
            <p className="text-xs leading-relaxed mt-1 mb-0 opacity-90">
              {safety?.message ||
                'If you are in distress or immediate danger, reach a live counselor directly in Kenya, across Africa, or anywhere worldwide.'}
            </p>
          </div>
        </div>
        {onDismiss && !isAcute && (
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss support banner"
            className="p-1 rounded-lg opacity-75 hover:opacity-100 transition-opacity"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Region Tabs */}
      <div className="flex flex-wrap gap-1.5 mt-4" role="tablist" aria-label="Helpline region">
        {CRISIS_REGIONS.map((tab) => {
          const active = region === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setRegion(tab.id)}
              className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
                active
                  ? 'bg-sm-primary text-sm-primary-ink border-sm-primary'
                  : 'bg-sm-surface text-sm-ink-secondary border-sm-border hover:border-sm-primary'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-3.5">
        {visibleResources.map((item) => {
          const external = item.href.startsWith('http');
          return (
            <a
              key={`${item.region}-${item.name}`}
              href={item.href}
              target={external ? '_blank' : undefined}
              rel={external ? 'noreferrer noopener' : undefined}
              className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl no-underline bg-sm-surface text-sm-ink border border-sm-border transition-colors hover:border-sm-primary"
            >
              <div className="min-w-0">
                <div className="text-[10px] uppercase tracking-wider font-semibold text-sm-ink-muted">
                  {item.region}
                </div>
                <div className="text-xs font-semibold truncate">{item.name}</div>
                <div className="text-xs font-medium mt-0.5 text-sm-primary">{item.contact}</div>
                {item.availability && (
                  <div className="text-[10px] text-sm-ink-muted truncate mt-0.5">
                    {item.availability}
                  </div>
                )}
              </div>
              {external ? (
                <ExternalLink className="w-4 h-4 shrink-0 opacity-60" />
              ) : (
                <PhoneCall className="w-4 h-4 shrink-0 text-sm-primary" />
              )}
            </a>
          );
        })}
      </div>
    </div>
  );
}
