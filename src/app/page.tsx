import { TicketProvider } from '@/contexts/ticket-context';
import { initialTickets } from '@/lib/data';
import { MainLayout } from '@/app/_components/main-layout';

export default function Home() {
  return (
    <TicketProvider initialData={initialTickets}>
      <MainLayout />
    </TicketProvider>
  );
}
