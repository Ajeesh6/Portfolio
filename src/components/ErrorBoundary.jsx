import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || 'An unexpected error occurred.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#080B16] px-6 text-center text-white">
          <div className="max-w-md rounded-2xl border border-white/10 bg-[#101629]/80 p-8 shadow-xl backdrop-blur-md">
            <h1 className="bg-gradient-to-r from-[#7C3AED] to-[#3B82F6] bg-clip-text text-2xl font-bold text-transparent">
              Something went wrong
            </h1>
            <p className="mt-3 text-sm text-slate-300">
              {this.state.errorMessage}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#3B82F6] px-5 py-2.5 text-sm font-medium text-white transition hover:opacity-90"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
