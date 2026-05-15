import { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export default class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-deepOcean text-white p-4">
          <div className="glass-card max-w-lg w-full p-8 text-center border-t-4 border-red-500 bg-red-500/10">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center">
                <AlertTriangle className="w-8 h-8 text-red-500" />
              </div>
            </div>
            <h1 className="text-2xl font-black mb-4">Something went wrong while loading the AI dashboard.</h1>
            <p className="text-gray-400 mb-6 font-mono text-sm break-words bg-black/50 p-4 rounded-lg text-left">
              {this.state.error?.message || "Unknown rendering error."}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-3 bg-red-500/20 text-red-400 font-bold rounded-xl hover:bg-red-500/30 transition-colors flex items-center justify-center gap-2 mx-auto"
            >
              <RefreshCw className="w-5 h-5" /> Reload Dashboard
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
