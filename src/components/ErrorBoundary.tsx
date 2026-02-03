import { Component } from 'react';
import type { ReactNode, ErrorInfo } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

/**
 * Error Boundary - catches rendering errors and prevents full app crash
 *
 * Recovery strategy:
 * 1. Log error for debugging
 * 2. Show user-friendly message
 * 3. Offer manual recovery options
 */
export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    // Log to console in development
    console.error('ErrorBoundary caught an error:', error);
    console.error('Component stack:', errorInfo.componentStack);

    // In production, you would send this to an error tracking service
    // e.g., Sentry, LogRocket, etc.
  }

  handleReset = (): void => {
    this.setState({ hasError: false, error: null });
  };

  handleClearStorage = (): void => {
    if (window.confirm('This will reset all your game data. Are you sure?')) {
      try {
        localStorage.removeItem('rpg-habit-storage');
        window.location.reload();
      } catch {
        // If localStorage is completely broken, just reload
        window.location.reload();
      }
    }
  };

  render(): ReactNode {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div style={styles.container}>
          <div style={styles.card}>
            <h1 style={styles.title}>Something went wrong</h1>
            <p style={styles.message}>
              The application encountered an unexpected error.
            </p>

            {this.state.error && (
              <details style={styles.details}>
                <summary style={styles.summary}>Error details</summary>
                <pre style={styles.pre}>
                  {this.state.error.message}
                </pre>
              </details>
            )}

            <div style={styles.actions}>
              <button onClick={this.handleReset} style={styles.button}>
                Try Again
              </button>
              <button
                onClick={this.handleClearStorage}
                style={styles.dangerButton}
              >
                Reset Game Data
              </button>
            </div>

            <p style={styles.hint}>
              If this keeps happening, try resetting your game data.
              Your browser may have corrupted save data.
            </p>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0a0a0a',
    padding: '20px',
  },
  card: {
    maxWidth: '500px',
    padding: '32px',
    backgroundColor: '#111',
    border: '1px solid #2a2a2a',
    textAlign: 'center',
  },
  title: {
    fontFamily: 'Cinzel, serif',
    fontSize: '1.5rem',
    color: '#d4af37',
    margin: '0 0 16px 0',
    letterSpacing: '0.1em',
  },
  message: {
    color: '#e8e0d0',
    margin: '0 0 24px 0',
    lineHeight: 1.6,
  },
  details: {
    marginBottom: '24px',
    textAlign: 'left',
  },
  summary: {
    color: '#6b6b6b',
    cursor: 'pointer',
    marginBottom: '8px',
  },
  pre: {
    backgroundColor: '#0a0a0a',
    padding: '12px',
    color: '#9f4a4a',
    fontSize: '0.75rem',
    overflow: 'auto',
    maxHeight: '100px',
    margin: 0,
  },
  actions: {
    display: 'flex',
    gap: '12px',
    justifyContent: 'center',
    marginBottom: '24px',
  },
  button: {
    padding: '10px 20px',
    backgroundColor: 'transparent',
    border: '1px solid #d4af37',
    color: '#d4af37',
    fontFamily: 'Cinzel, serif',
    fontSize: '0.85rem',
    cursor: 'pointer',
    letterSpacing: '0.1em',
  },
  dangerButton: {
    padding: '10px 20px',
    backgroundColor: 'transparent',
    border: '1px solid #9f4a4a',
    color: '#9f4a4a',
    fontFamily: 'Cinzel, serif',
    fontSize: '0.85rem',
    cursor: 'pointer',
    letterSpacing: '0.1em',
  },
  hint: {
    color: '#6b6b6b',
    fontSize: '0.75rem',
    margin: 0,
  },
};
