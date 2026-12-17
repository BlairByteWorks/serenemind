import { Link } from 'react-router-dom';
import { PhoneCall, ExternalLink } from 'lucide-react';
import SereneMindLogo from '../brand/SereneMindLogo';

export default function Footer() {
  return (
    <footer className="w-full border-t border-sm-border bg-sm-bg-subtle mt-auto">
      <div className="sm-shell py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
        {/* Brand */}
        <div className="lg:col-span-5 flex flex-col gap-3 max-w-sm">
          <SereneMindLogo size="md" />
          <p className="text-sm leading-relaxed text-sm-ink-secondary m-0">
            A quiet, private sanctuary for honest reflection.
          </p>
          <span className="text-xs text-sm-ink-muted">
            Anonymous · Optional account sync · Worldwide access
          </span>
        </div>

        {/* Sanctuary Links */}
        <div className="lg:col-span-2 flex flex-col gap-3">
          <h2 className="sm-eyebrow text-sm-ink-muted m-0">Sanctuary</h2>
          <nav className="flex flex-col gap-2.5 text-sm" aria-label="Sanctuary footer links">
            <Link to="/" className="no-underline text-sm-ink-secondary hover:text-sm-primary">
              Home
            </Link>
            <Link to="/chat" className="no-underline text-sm-ink-secondary hover:text-sm-primary">
              Start Session
            </Link>
            <Link
              to="/journal"
              className="no-underline text-sm-ink-secondary hover:text-sm-primary"
            >
              Journal
            </Link>
            <Link
              to="/signup"
              className="no-underline text-sm-ink-secondary hover:text-sm-primary"
            >
              Create Account
            </Link>
          </nav>
        </div>

        {/* Methodology Links */}
        <div className="lg:col-span-2 flex flex-col gap-3">
          <h2 className="sm-eyebrow text-sm-ink-muted m-0">Methodology</h2>
          <nav className="flex flex-col gap-2.5 text-sm" aria-label="Methodology footer links">
            <Link
              to="/approach"
              className="no-underline text-sm-ink-secondary hover:text-sm-primary"
            >
              Approach
            </Link>
            <Link
              to="/privacy"
              className="no-underline text-sm-ink-secondary hover:text-sm-primary"
            >
              Privacy
            </Link>
            <Link
              to="/chat?modality=cbt"
              className="no-underline text-sm-ink-secondary hover:text-sm-primary"
            >
              CBT Reframing
            </Link>
            <Link
              to="/chat?modality=grounding"
              className="no-underline text-sm-ink-secondary hover:text-sm-primary"
            >
              Grounding
            </Link>
          </nav>
        </div>

        {/* Unbiased 24/7 Support: Kenya, Africa & International */}
        <div className="lg:col-span-3 flex flex-col gap-3">
          <h2 className="sm-eyebrow text-sm-clay m-0">24/7 Crisis Support</h2>
          <div className="rounded-2xl border border-sm-border bg-sm-surface p-4 flex flex-col gap-2.5 text-xs">
            <a
              href="tel:1199"
              className="flex items-center justify-between gap-2 no-underline text-sm-ink hover:text-sm-primary"
            >
              <span className="font-medium">Kenya · Red Cross 1199</span>
              <PhoneCall className="w-3.5 h-3.5 text-sm-primary shrink-0" />
            </a>
            <a
              href="tel:+254722178177"
              className="flex items-center justify-between gap-2 no-underline text-sm-ink-secondary hover:text-sm-primary"
            >
              <span>Kenya · Befrienders +254 722 178 177</span>
              <PhoneCall className="w-3.5 h-3.5 text-sm-sage shrink-0" />
            </a>
            <a
              href="tel:0800567567"
              className="flex items-center justify-between gap-2 no-underline text-sm-ink-secondary hover:text-sm-primary"
            >
              <span>South Africa · SADAG 0800 567 567</span>
              <PhoneCall className="w-3.5 h-3.5 text-sm-sage shrink-0" />
            </a>
            <a
              href="https://findahelpline.com/"
              target="_blank"
              rel="noreferrer noopener"
              className="flex items-center justify-between gap-2 no-underline text-sm-ink-secondary hover:text-sm-primary pt-1 border-t border-sm-border"
            >
              <span>Africa &amp; Global · findahelpline.com</span>
              <ExternalLink className="w-3.5 h-3.5 text-sm-ink-muted shrink-0" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-sm-border">
        <div className="sm-shell py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-sm-ink-muted">
          <span>© 2026 SereneMind</span>
          <span>
            Crisis help: Kenya 1199 · South Africa 0800 567 567 · Nigeria 0800 800 2000 · Global
            findahelpline.com
          </span>
        </div>
      </div>
    </footer>
  );
}
