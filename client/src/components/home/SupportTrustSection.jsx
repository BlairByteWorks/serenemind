import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  PhoneCall,
  ExternalLink,
  ArrowRight,
  LifeBuoy,
  Check,
} from 'lucide-react';
import CrisisBanner from '../chat/CrisisBanner';

const PRIVACY_POINTS = [
  'Start anonymously with zero sign-up',
  'Off-the-Record mode leaves zero trace',
  'Optional encrypted account for cross-device sync',
];

export default function SupportTrustSection() {
  const [crisisModalOpen, setCrisisModalOpen] = useState(false);

  useEffect(() => {
    if (!crisisModalOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') setCrisisModalOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [crisisModalOpen]);

  return (
    <section className="w-full bg-sm-bg">
      <div className="sm-shell py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Privacy Card */}
        <div className="sm-card rounded-3xl p-7 sm:p-8 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-4">
            <div className="w-10 h-10 rounded-xl bg-sm-primary-soft text-sm-primary flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-normal text-sm-ink m-0">
              Your Privacy, Your Control.
            </h2>
            <ul className="m-0 p-0 list-none flex flex-col gap-2.5 text-sm text-sm-ink-secondary">
              {PRIVACY_POINTS.map((point) => (
                <li key={point} className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-sm-primary shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-5 pt-4 border-t border-sm-border text-xs font-semibold">
            <Link
              to="/privacy"
              className="inline-flex items-center gap-1.5 text-sm-primary no-underline hover:underline"
            >
              <span>Privacy &amp; Data</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/signup"
              className="text-sm-ink-secondary no-underline hover:text-sm-primary hover:underline"
            >
              Optional Account
            </Link>
          </div>
        </div>

        {/* Regional & Global Crisis Support Card */}
        <div className="sm-card rounded-3xl p-7 sm:p-8 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-4">
            <div className="w-10 h-10 rounded-xl bg-sm-clay-soft text-sm-clay flex items-center justify-center">
              <LifeBuoy className="w-5 h-5" />
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-normal text-sm-ink m-0">
              24/7 Live Crisis Care — Kenya, Africa &amp; Worldwide.
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <a
                href="tel:1199"
                className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border border-sm-border bg-sm-bg text-sm-ink no-underline hover:border-sm-primary"
              >
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-sm-ink-muted">
                    Kenya · 24/7
                  </div>
                  <div className="font-semibold">Kenya Red Cross · 1199</div>
                </div>
                <PhoneCall className="w-3.5 h-3.5 text-sm-primary shrink-0" />
              </a>

              <a
                href="tel:+254722178177"
                className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border border-sm-border bg-sm-bg text-sm-ink no-underline hover:border-sm-primary"
              >
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-sm-ink-muted">
                    Kenya
                  </div>
                  <div className="font-semibold">Befrienders · +254 722 178 177</div>
                </div>
                <PhoneCall className="w-3.5 h-3.5 text-sm-primary shrink-0" />
              </a>

              <a
                href="tel:0800567567"
                className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border border-sm-border bg-sm-bg text-sm-ink no-underline hover:border-sm-primary"
              >
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-sm-ink-muted">
                    South Africa · 24/7
                  </div>
                  <div className="font-semibold">SADAG · 0800 567 567</div>
                </div>
                <PhoneCall className="w-3.5 h-3.5 text-sm-primary shrink-0" />
              </a>

              <a
                href="tel:08008002000"
                className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border border-sm-border bg-sm-bg text-sm-ink no-underline hover:border-sm-primary"
              >
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-sm-ink-muted">
                    Nigeria · 24/7
                  </div>
                  <div className="font-semibold">Safe Place · 0800 800 2000</div>
                </div>
                <PhoneCall className="w-3.5 h-3.5 text-sm-primary shrink-0" />
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-sm-border text-xs font-semibold">
            <a
              href="https://findahelpline.com/"
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 text-sm-ink-secondary no-underline hover:text-sm-primary"
            >
              <span>findahelpline.com</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={() => setCrisisModalOpen(true)}
              className="text-sm-clay hover:underline"
            >
              View all regional helplines →
            </button>
          </div>
        </div>
      </div>

      {crisisModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="24/7 Crisis Support Resources"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-[2px]"
          onClick={() => setCrisisModalOpen(false)}
        >
          <div className="w-full max-w-xl" onClick={(e) => e.stopPropagation()}>
            <CrisisBanner onDismiss={() => setCrisisModalOpen(false)} />
          </div>
        </div>
      )}
    </section>
  );
}
