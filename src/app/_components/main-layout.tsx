'use client';

import { useTicketContext } from '@/contexts/ticket-context';
import { Header } from './header';
import { TicketList } from './ticket-list';
import { TicketDetails } from './ticket-details';
import { Card } from '@/components/ui/card';
import { TicketIcon } from 'lucide-react';

export function MainLayout() {
  const { selectedTicket } = useTicketContext();

  return (
    <div className="flex flex-col h-screen bg-background text-foreground">
      <Header />
      <main className="flex-1 grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-4 p-4 overflow-hidden">
        <div className="md:col-span-1 xl:col-span-1 h-full">
          <TicketList />
        </div>
        <div className="md:col-span-2 xl:col-span-3 h-full overflow-hidden">
          {selectedTicket ? (
            <TicketDetails key={selectedTicket.id} />
          ) : (
            <Card className="h-full flex items-center justify-center border-dashed border-2 bg-card/50">
              <div className="text-center text-muted-foreground p-8">
                <TicketIcon className="mx-auto h-16 w-16 mb-4 text-rainbow" />
                <h2 className="text-xl font-semibold mb-2 text-rainbow">Welcome to Rainbow Tickets</h2>
                <p>Select a ticket from the list to view its details, or create a new one.</p>
              </div>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}
