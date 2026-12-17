import { Link } from 'react-router-dom';
import { ArrowRight, HeartHandshake, Sparkles, Compass, Wind } from 'lucide-react';
import { MODALITY_LIST } from '@serenemind/shared/session';

const MODALITY_ICONS = {
  reflective: HeartHandshake,
  cbt: Sparkles,
  act: Compass,
  grounding: Wind,
};

const SHORT_SUMMARIES = {
  reflective: 'Unpack heavy feelings at your own pace.',
  cbt: 'Spot thought loops and find balanced perspective.',
  act: 'Move forward gently, guided by your values.',
  grounding: 'Steady your breath when overwhelm spikes.',
};

export default function ModalitiesSection() {
  return (
    <section className="w-full bg-sm-bg">
      <div className="sm-shell py-14 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="sm-eyebrow text-sm-clay">Therapeutic Lenses</span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-sm-ink m-0 mt-1.5">
              Four ways to talk it through.
            </h2>
          </div>
          <Link
            to="/approach"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-sm-primary no-underline hover:underline"
          >
            <span>Compare approaches</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {MODALITY_LIST.map((mod, idx) => {
            const Icon = MODALITY_ICONS[mod.id] || HeartHandshake;
            return (
              <Link
                key={mod.id}
                to={`/chat?modality=${mod.id}`}
                className="group sm-card rounded-2xl p-6 flex flex-col justify-between gap-6 no-underline transition-all hover:-translate-y-0.5 hover:border-sm-primary"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-10 h-10 rounded-xl bg-sm-primary-soft text-sm-primary flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-semibold text-sm-ink-muted">0{idx + 1}</span>
                  </div>
                  <h3 className="font-display text-base font-semibold text-sm-ink m-0">
                    {mod.label}
                  </h3>
                  <p className="text-sm leading-relaxed text-sm-ink-secondary m-0">
                    {SHORT_SUMMARIES[mod.id] || mod.bestFor}
                  </p>
                </div>
                <div className="pt-3 border-t border-sm-border flex items-center justify-between text-xs font-semibold text-sm-primary">
                  <span>Start</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
