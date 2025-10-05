import React from 'react';
import ReactDOM from 'react-dom/client';
import { AppProviders } from './app/providers';
import App from './App';
import './shared/styles';

async function enableMocking() {
  const mocksEnabled = import.meta.env.VITE_MOCK_ENABLED !== 'false';
  
  if (import.meta.env.MODE !== 'development' || !mocksEnabled) {
    return;
  }

  const { worker } = await import('./mocks/browser');
  
  return worker.start({
    onUnhandledRequest: 'bypass',
  });
}

enableMocking().then(() => {
  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <AppProviders>
        <App />
      </AppProviders>
    </React.StrictMode>,
  );
});
