const PILLARS = [
  {
    step: '01',
    title: 'Listens first',
    body: 'Meets you where you are, never lectures.',
  },
  {
    step: '02',
    title: 'Spots thought loops gently',
    body: 'Surfaces recurring patterns quietly as you reflect.',
  },
  {
    step: '03',
    title: 'Grounding & 4-4-6 breathwork built in',
    body: 'Guided pacing and live crisis care always one tap away.',
  },
];

export default function CadenceSection() {
  const baseUrl = import.meta.env.BASE_URL;

  return (
    <section className="w-full bg-sm-bg-subtle border-y border-sm-border">
      <div className="sm-shell py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-5">
          <img
            src={`${baseUrl}images/approach-calm.jpg`}
            alt="Quiet morning reflection with ceramic tea mug and open notebook by a sunlit window"
            className="w-full aspect-[4/3] object-cover rounded-2xl border border-sm-border shadow-sm-sm sm-photo block"
          />
        </div>

        <div className="lg:col-span-7 flex flex-col gap-6">
          <div>
            <span className="sm-eyebrow text-sm-primary">Guided Pacing</span>
            <h2 className="font-editorial text-3xl sm:text-4xl leading-[1.12] font-normal tracking-[-0.02em] text-sm-ink m-0 mt-1.5">
              Unhurried dialogue. One question at a time.
            </h2>
          </div>

          <div className="flex flex-col divide-y divide-sm-border border-y border-sm-border">
            {PILLARS.map((item) => (
              <div
                key={item.step}
                className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
              >
                <span className="text-xs font-semibold text-sm-clay sm:col-span-1">
                  {item.step}
                </span>
                <h3 className="text-sm font-semibold text-sm-ink m-0 sm:col-span-5">
                  {item.title}
                </h3>
                <p className="text-sm text-sm-ink-secondary m-0 sm:col-span-6">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
