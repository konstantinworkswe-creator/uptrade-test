import React, { Component, type ReactNode } from 'react';
import { Button } from '../button/Button';
import { AppError, ErrorType } from '../../types/errors';
import styles from './ErrorBoundary.module.css';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: React.ErrorInfo) => void;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    if (this.props.onError) {
      this.props.onError(error, errorInfo);
    }
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: undefined });
  };

  handleGoHome = () => {
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      const error = this.state.error;
      const isAppError = error instanceof AppError;
      const errorType = isAppError ? error.type : ErrorType.UNKNOWN;

      return (
        <div className={styles.errorBoundary}>
          <div className={styles.errorContainer}>
            <div className={styles.errorIcon}>
              {errorType === ErrorType.NETWORK ? 'сеть' : 'система'}
            </div>
            
            <h1 className={styles.errorTitle}>
              Что-то пошло не так
            </h1>
            
            <p className={styles.errorMessage}>
              {isAppError ? error.message : 'Произошла неожиданная ошибка'}
            </p>

            {import.meta.env.MODE === 'development' && error && (
              <details className={styles.errorDetails}>
                <summary>Детали ошибки (только в разработке)</summary>
                <pre className={styles.errorStack}>
                  {error.stack}
                </pre>
              </details>
            )}

            <div className={styles.errorActions}>
              <Button 
                onClick={this.handleRetry}
                variant="outline"
              >
                Попробовать снова
              </Button>
              <Button 
                onClick={this.handleGoHome}
              >
                На главную
              </Button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
