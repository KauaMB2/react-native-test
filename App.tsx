import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { EventListScreen } from './src/components/EventListScreen';

const queryClient = new QueryClient();

function AppContent() {
  return <EventListScreen />;
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
    </QueryClientProvider>
  );
}
