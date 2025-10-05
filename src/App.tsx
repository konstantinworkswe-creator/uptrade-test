import { AppRouter } from './app/routing';
import { ErrorBoundary } from './shared/ui/error-boundary';

function App() {
  return (
    <ErrorBoundary>
      <AppRouter />
    </ErrorBoundary>
  );
}

export default App;
