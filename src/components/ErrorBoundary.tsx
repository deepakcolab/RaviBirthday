import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'Something unexpected happened while loading the celebration.',
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('Application boundary caught error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      let friendlyMessage = 'We encountered a temporary issue displaying this section.';
      try {
        const parsed = JSON.parse(this.state.message);
        if (parsed && parsed.operationType) {
          friendlyMessage =
            'We had trouble connecting to the live guestbook. Please refresh or sign in again.';
        }
      } catch {
        // non-JSON error message
      }

      return (
        <div className="min-h-screen bg-[#FAFAF8] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white border border-[#E7E5E0] rounded-2xl p-8 text-center">
            <h2 className="font-display text-2xl font-semibold text-[#18181B] mb-3">
              A quick pause in the celebration
            </h2>
            <p className="text-sm text-[#52525B] leading-relaxed mb-6">{friendlyMessage}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-[#E11D48] rounded-xl hover:bg-[#BE123C] transition-colors cursor-pointer whitespace-nowrap"
            >
              Reload Celebration
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
