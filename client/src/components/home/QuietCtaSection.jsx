import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function QuietCtaSection() {
  const baseUrl = import.meta.env.BASE_URL;

  return (
    <section className="w-full bg-sm-bg">
      <div className="sm-shell pb-16 lg:pb-20">
        <div className="relative rounded-3xl overflow-hidden min-h-[280px] sm:min-h-[300px] flex items-center justify-center text-center border border-sm-border shadow-sm-md">
          <img
            src={`${baseUrl}images/privacy-stillness.jpg`}
            alt="Soft afternoon leaf shadows over a linen journal on stone"
            className="absolute inset-0 w-full h-full object-cover sm-photo"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(16,24,21,0.58) 0%, rgba(16,24,21,0.8) 100%)',
            }}
          />

          <div className="relative z-10 px-6 py-12 max-w-xl flex flex-col items-center gap-4">
            <h2 className="font-editorial text-3xl sm:text-5xl font-normal tracking-[-0.02em] text-white m-0">
              Ready when you are.
            </h2>
            <p className="text-sm sm:text-base text-white/85 m-0">
              Anonymous anytime. Optional encrypted sync.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
              <Link
                to="/chat"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold no-underline bg-[#f8f7f3] text-[#16241f] hover:bg-white transition-all"
              >
                <span>Enter Sanctuary</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/signup"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-medium no-underline text-white border border-white/30 bg-white/10 backdrop-blur-md hover:bg-white/20 transition-colors"
              >
                <span>Create Account</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
