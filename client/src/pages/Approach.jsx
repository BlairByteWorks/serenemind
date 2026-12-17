import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MODALITY_LIST, MODALITIES } from '@serenemind/shared/session';
import { Layers, ShieldAlert, MessageSquareText, ArrowRight, LifeBuoy } from 'lucide-react';
import EditorialBanner from '../components/layout/EditorialBanner';
import CrisisBanner from '../components/chat/CrisisBanner';

const MODALITY_DETAILS = {
  reflective: {
    expect: ['Warm emotional attunement before any advice', 'Space to sort tangled feelings out loud'],
    user: 'I stay busy all day, yet by evening I feel behind and unable to switch off.',
    reply:
      'Carrying an unfinished checklist into the night leaves no real boundary between effort and rest. What feels hardest about letting today end as it is?',
  },
  cbt: {
    expect: ['Gentle spotlight on all-or-nothing or "should" thinking', 'Grounded evidence checks without harshness'],
    user: 'I missed one detail in today’s review and now I feel like I am failing at everything.',
    reply:
      'Notice how one small oversight quickly became a sweeping verdict. If a close friend made that same mistake today, what balanced truth would you remind them of?',
  },
  act: {
    expect: ['Room for difficult feelings without fighting them', 'Small, realistic next steps aligned with your values'],
    user: 'I know the boundary I need to set, but guilt keeps talking me out of saying it.',
    reply:
      'You can feel the pull of guilt and still honor what keeps your relationships honest. If guilt did not decide today, what small step aligns with your values?',
  },
  grounding: {
    expect: ['Present-moment body and sensory anchoring', 'Short, steady pacing when overwhelm spikes'],
    user: 'My chest feels tight and my thoughts keep racing months ahead.',
    reply:
      'Before solving next month, feel the chair beneath you and take one slow exhale. What is one calm physical anchor in the room right beside you?',
  },
};

export default function Approach() {
  const baseUrl = import.meta.env.BASE_URL;
  const [selectedId, setSelectedId] = useState('reflective');
  const [crisisModalOpen, setCrisisModalOpen] = useState(false);

  useEffect(() => {
    if (!crisisModalOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') setCrisisModalOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [crisisModalOpen]);

  const activeModality = MODALITIES[selectedId] || MODALITIES.reflective;
  const details = MODALITY_DETAILS[selectedId] || MODALITY_DETAILS.reflective;

  return (
    <main className="flex-1 flex flex-col">
      <EditorialBanner
        eyebrow="Clinical Approach"
        title="Thoughtful care, never generic chat."
        subtitle="Four evidence-based frameworks paced to help you think clearly without overwhelm."
        imageSrc={`${baseUrl}images/approach-calm.jpg`}
        imageAlt="Quiet morning tea and open linen journal by sunlit window"
      />

      {/* Section 1: Interactive Modality Explorer */}
      <section className="w-full bg-sm-bg">
        <div className="sm-shell py-10 lg:py-14 flex flex-col gap-6">
          {/* 4-column equal tab row */}
          <div
            className="grid grid-cols-2 lg:grid-cols-4 gap-3"
            role="tablist"
            aria-label="Therapeutic lenses"
          >
            {MODALITY_LIST.map((m, idx) => {
              const active = m.id === selectedId;
              return (
                <button
                  key={m.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedId(m.id)}
                  className={`text-left px-4 py-3.5 rounded-2xl border transition-all flex items-center justify-between gap-2 ${
                    active
                      ? 'bg-sm-primary text-sm-primary-ink border-sm-primary shadow-sm-sm'
                      : 'bg-sm-surface text-sm-ink border-sm-border hover:border-sm-primary'
                  }`}
                >
                  <span className="text-xs sm:text-sm font-semibold truncate">{m.shortLabel}</span>
                  <span
                    className={`text-xs font-semibold ${
                      active ? 'text-sm-primary-ink/80' : 'text-sm-ink-muted'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Aligned 12-col Detail Card */}
          <div className="sm-card rounded-3xl p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 flex flex-col gap-4">
              <h2 className="font-editorial text-3xl font-normal text-sm-ink m-0">
                {activeModality.label}
              </h2>
              <p className="text-sm leading-relaxed text-sm-ink-secondary m-0">
                {activeModality.description}
              </p>

              <div className="pt-2 border-t border-sm-border flex flex-col gap-2 text-xs">
                <div>
                  <span className="font-semibold text-sm-clay">Best when: </span>
                  <span className="text-sm-ink-secondary">{activeModality.bestFor}</span>
                </div>
                <div>
                  <span className="font-semibold text-sm-primary">What to expect:</span>
                  <ul className="m-0 mt-1 pl-4 flex flex-col gap-1 text-sm-ink-secondary">
                    {details.expect.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to={`/chat?modality=${activeModality.id}`}
                  className="sm-btn-primary px-6 py-3 text-xs no-underline"
                >
                  <span>Start in {activeModality.shortLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl border border-sm-border bg-sm-bg p-5 sm:p-6 flex flex-col gap-4">
              <span className="sm-eyebrow text-sm-ink-muted">Dialogue Example</span>
              <div className="flex justify-end">
                <div className="max-w-[85%] rounded-2xl rounded-br-sm px-4 py-3 text-xs sm:text-sm leading-relaxed bg-sm-primary text-sm-primary-ink">
                  {details.user}
                </div>
              </div>
              <div className="max-w-[92%] rounded-2xl rounded-tl-sm border border-sm-border bg-sm-surface px-4 py-3.5 text-xs sm:text-sm leading-relaxed text-sm-ink">
                {details.reply}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: 3 Clinical Standards */}
      <section className="w-full bg-sm-bg-subtle border-y border-sm-border">
        <div className="sm-shell py-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="sm-card rounded-2xl p-6 flex flex-col gap-2.5">
            <MessageSquareText className="w-5 h-5 text-sm-primary" />
            <h3 className="font-display text-base font-semibold text-sm-ink m-0">
              One-Question Pacing
            </h3>
            <p className="text-sm leading-relaxed text-sm-ink-secondary m-0">
              Every reply reflects what you shared and ends with a single focused question.
            </p>
          </div>

          <div className="sm-card rounded-2xl p-6 flex flex-col gap-2.5">
            <Layers className="w-5 h-5 text-sm-primary" />
            <h3 className="font-display text-base font-semibold text-sm-ink m-0">
              Rolling Session Memory
            </h3>
            <p className="text-sm leading-relaxed text-sm-ink-secondary m-0">
              Tracks emotional themes and conversation pacing naturally across longer sessions.
            </p>
          </div>

          <div className="sm-card rounded-2xl p-6 flex flex-col gap-2.5">
            <ShieldAlert className="w-5 h-5 text-sm-clay" />
            <h3 className="font-display text-base font-semibold text-sm-ink m-0">
              Unbiased Crisis Guardrails
            </h3>
            <p className="text-sm leading-relaxed text-sm-ink-secondary m-0">
              Immediately surfaces verified Kenyan, African, and global helplines whenever acute
              distress appears.
            </p>
          </div>
        </div>
      </section>

      {/* Section 3: Honest Boundaries & Live Help */}
      <section className="w-full bg-sm-bg">
        <div className="sm-shell py-10">
          <div className="rounded-2xl px-6 py-5 border border-sm-border bg-sm-surface-tint flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-sm font-semibold text-sm-ink">Honest boundaries</span>
              <p className="text-xs sm:text-sm text-sm-ink-secondary m-0">
                Built for reflection and daily coping — not a replacement for licensed clinical or
                emergency care.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setCrisisModalOpen(true)}
              className="sm-btn-secondary px-4 py-2 text-xs shrink-0 self-start md:self-auto"
            >
              <LifeBuoy className="w-3.5 h-3.5 text-sm-clay" />
              <span>View Regional Crisis Helplines</span>
            </button>
          </div>
        </div>
      </section>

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
    </main>
  );
}
