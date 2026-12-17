import { Link } from 'react-router-dom';
import { ArrowRight, Lock, ShieldCheck, Globe } from 'lucide-react';

export default function HeroSection() {
  const baseUrl = import.meta.env.BASE_URL;

  return (
    <section className="w-full bg-sm-bg">
      <div className="sm-shell pt-6 pb-10">
        <div className="relative rounded-3xl overflow-hidden min-h-[500px] lg:min-h-[560px] flex flex-col justify-between border border-sm-border shadow-sm-lg">
          <img
            src={`${baseUrl}images/hero-sanctuary.jpg`}
            alt="Sunlit minimalist sanctuary room with sheer linen curtains and oak chair"
            className="absolute inset-0 w-full h-full object-cover sm-photo"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(16,24,21,0.86) 0%, rgba(16,24,21,0.54) 55%, rgba(16,24,21,0.16) 100%)',
            }}
          />

          <div className="relative z-10 p-8 sm:p-12 lg:p-16 max-w-2xl my-auto flex flex-col items-start gap-5">
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[62px] leading-[1.04] tracking-[-0.025em] font-normal text-white m-0">
              A quiet place to clear your mind.
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-white/85 max-w-lg m-0">
              Private, real-time therapeutic reflection — anonymous by default, built for
              everyone.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/chat"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold no-underline bg-[#f8f7f3] text-[#16241f] hover:bg-white transition-all shadow-sm-md"
              >
                <span>Start a Session</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/approach"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-medium no-underline text-white border border-white/30 bg-white/10 backdrop-blur-md hover:bg-white/20 transition-colors"
              >
                <span>How It Works</span>
              </Link>
            </div>
          </div>

          {/* Aligned Bottom Trust Bar */}
          <div className="relative z-10 px-8 sm:px-12 lg:px-16 py-4 border-t border-white/15 bg-black/25 backdrop-blur-md flex flex-wrap items-center justify-between gap-4 text-xs text-white/90">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <span className="inline-flex items-center gap-2">
                <Lock className="w-3.5 h-3.5 text-[#c8ddd1]" />
                <span>No sign-up needed</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-[#c8ddd1]" />
                <span>Encrypted memory &amp; optional sync</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <Globe className="w-3.5 h-3.5 text-[#d89671]" />
                <span>Kenya, Africa &amp; Global crisis support</span>
              </span>
            </div>
            <span className="font-medium text-white/80">Open 24/7</span>
          </div>
        </div>
      </div>
    </section>
  );
}
