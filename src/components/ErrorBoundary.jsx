import React from 'react';
import { RefreshCw, ArrowLeft } from 'lucide-react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error('Uncaught UI error:', error, info);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center px-6 bg-[var(--bg-canvas)] text-[var(--text-primary)]">
          <div className="max-w-lg w-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 sm:p-10">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-muted)] mb-4">
              Runtime Error
            </p>
            <h1 className="font-display text-3xl font-bold tracking-tight mb-3">
              Something broke while rendering this view.
            </h1>
            <p className="text-[var(--text-secondary)] text-base mb-8">
              Reloading usually clears transient state. If the issue persists, head back to the homepage.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={this.handleReload}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--bg-inverse)] text-[var(--text-inverse)] font-medium text-sm hover:opacity-90 transition-opacity cursor-pointer"
              >
                <RefreshCw size={15} />
                Reload page
              </button>
              <a
                href="/"
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-[var(--border-strong)] text-[var(--text-primary)] font-medium text-sm hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                <ArrowLeft size={15} />
                Go home
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
