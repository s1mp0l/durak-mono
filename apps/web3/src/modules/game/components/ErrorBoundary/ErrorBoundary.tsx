import { Component, ReactNode } from 'react';
import s from './ErrorBoundary.module.scss';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

const ERROR_TIMEOUT = 3000;

class ErrorBoundary extends Component<Props, State> {
  private timeoutId: NodeJS.Timeout | null = null;

  public state: State = {
    hasError: false,
    error: null
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  private setErrorState(error: Error) {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }
    this.setState({ hasError: true, error: new Error(error.message) });

    this.timeoutId = setTimeout(() => {
      this.setState({ hasError: false, error: null });
    }, ERROR_TIMEOUT);
  }

  private handleErrorEvent = (event: ErrorEvent) => {
    event.preventDefault();
    event.stopPropagation();

    if (
      event.message === "Script error." ||
      event.message === "ResizeObserver loop limit exceeded"
    ) {
      return;
    }

    console.log(`Game action rejected: ${event.error.message}`);

    this.setErrorState(event.error);
  };

  componentDidMount() {
    window.addEventListener("error", this.handleErrorEvent);
  }

  public componentDidCatch(error: Error) {
    this.setErrorState(error);
  }

  public componentWillUnmount() {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }
    window.removeEventListener("error", this.handleErrorEvent);
  }

  public render() {
    console.log("render");

    return (
      <>
        {
          this.state.hasError
            ? (
              <div className={s.errorContainer} key={Math.random().toString()}>
                <p className={s.errorMessage}>
                  {this.state.error?.message || "An error occurred"}
                </p>
              </div>
            )
            : null
        }

        {this.props.children}
      </>
    );
  }
}

const dispatchErrorForBoundary = (e: Error) => window.dispatchEvent(new ErrorEvent('error', { error: e }));

export { ErrorBoundary, dispatchErrorForBoundary }; 