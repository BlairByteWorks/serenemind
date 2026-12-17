export default function EditorialBanner({
  eyebrow,
  title,
  subtitle,
  imageSrc,
  imageAlt,
  actions = null,
}) {
  return (
    <section className="w-full bg-sm-bg">
      <div className="sm-shell pt-6 pb-8">
        <div className="relative rounded-3xl overflow-hidden min-h-[240px] sm:min-h-[270px] flex items-end border border-sm-border shadow-sm-md">
          <img
            src={imageSrc}
            alt={imageAlt}
            className="absolute inset-0 w-full h-full object-cover sm-photo"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(16,24,21,0.86) 0%, rgba(16,24,21,0.58) 55%, rgba(16,24,21,0.22) 100%)',
            }}
          />

          <div className="relative z-10 w-full p-7 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl flex flex-col gap-2">
              {eyebrow && (
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#c8ddd1]">
                  {eyebrow}
                </span>
              )}
              <h1 className="font-editorial text-3xl sm:text-5xl font-normal tracking-[-0.02em] text-white m-0">
                {title}
              </h1>
              {subtitle && (
                <p className="text-sm sm:text-base text-white/85 m-0 max-w-xl leading-relaxed">
                  {subtitle}
                </p>
              )}
            </div>

            {actions && (
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">{actions}</div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
