import { Component } from 'react';
import { RefreshCw, Home } from 'lucide-react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <main className="sm-container py-20 flex-1 flex items-center justify-center">
        <div className="sm-card rounded-3xl p-8 sm:p-10 max-w-lg text-center flex flex-col items-center gap-4">
          <span className="sm-eyebrow text-sm-clay">Sanctuary Recovery</span>
          <h1 className="font-editorial text-3xl font-medium text-sm-ink m-0">
            Something interrupted this view.
          </h1>
          <p className="text-sm text-sm-ink-secondary leading-relaxed m-0">
            Your locally saved reflections remain untouched on this device. Reload the page or
            return to the home view to continue.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="sm-btn-primary px-5 py-2.5 text-xs"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reload Sanctuary</span>
            </button>
            <a href="/" className="sm-btn-secondary px-5 py-2.5 text-xs no-underline">
              <Home className="w-3.5 h-3.5" />
              <span>Return Home</span>
            </a>
          </div>
        </div>
      </main>
    );
  }
}
