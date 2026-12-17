import { Link } from 'react-router-dom';
import { ArrowLeft, MessageSquarePlus } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="sm-container py-20 flex-1 flex items-center justify-center">
      <div className="sm-card rounded-3xl p-10 max-w-lg text-center flex flex-col items-center gap-4">
        <span className="sm-eyebrow text-sm-clay">404 — Page Not Found</span>
        <h1 className="font-editorial text-3xl sm:text-4xl font-medium text-sm-ink m-0">
          This quiet corner does not exist.
        </h1>
        <p className="text-sm text-sm-ink-secondary leading-relaxed m-0">
          Return to the sanctuary home page or step directly into a private reflection session.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link to="/" className="sm-btn-secondary px-5 py-2.5 text-xs no-underline">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Sanctuary</span>
          </Link>
          <Link to="/chat" className="sm-btn-primary px-5 py-2.5 text-xs no-underline">
            <MessageSquarePlus className="w-3.5 h-3.5" />
            <span>Begin Session</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
