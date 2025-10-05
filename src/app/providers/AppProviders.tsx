import { type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MantineProvider } from '@mantine/core';
import { NotificationProvider, NotificationContainer } from '../../shared/ui/notification';
import { QUERY_CONFIG } from '../../shared/config';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: QUERY_CONFIG.STALE_TIME,
      retry: QUERY_CONFIG.RETRY_COUNT,
      retryDelay: (attemptIndex) => Math.min(
        QUERY_CONFIG.BASE_RETRY_DELAY * 2 ** attemptIndex, 
        QUERY_CONFIG.MAX_RETRY_DELAY
      ),
      refetchOnWindowFocus: false,
      refetchOnReconnect: true,
    },
  },
});

interface AppProvidersProps {
  children: ReactNode;
}

export const AppProviders = ({ children }: AppProvidersProps) => {
  return (
    <MantineProvider>
      <NotificationProvider>
        <QueryClientProvider client={queryClient}>
          {children}
        </QueryClientProvider>
        <NotificationContainer />
      </NotificationProvider>
    </MantineProvider>
  );
};
