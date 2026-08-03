import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  error: Error | null;
}

/**
 * Catches render errors so a single broken page shows a recoverable message
 * instead of a blank white screen.
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Unhandled render error:', error, info.componentStack);
  }

  render() {
    if (!this.state.error) return this.props.children;

    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center px-5 py-32 text-center sm:px-8">
        <p className="eyebrow mb-6">Something went wrong</p>
        <h1 className="mb-5 text-4xl leading-tight sm:text-5xl">
          We have burnt this one, sorry
        </h1>
        <p className="mb-10 text-lg leading-relaxed text-charcoal-soft">
          An unexpected error stopped this page from loading. Reloading usually fixes it — if it
          does not, the rest of the site should still work normally.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex items-center rounded-full bg-charcoal px-7 py-3.5 text-sm font-medium text-cream transition-all duration-300 hover:bg-brass-deep"
          >
            Reload the page
          </button>
          <a
            href="/"
            className="inline-flex items-center rounded-full border border-beige-deep bg-ivory px-7 py-3.5 text-sm font-medium text-charcoal transition-all duration-300 hover:border-brass hover:text-brass-deep"
          >
            Go home
          </a>
        </div>
      </div>
    );
  }
}
