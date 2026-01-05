'use client';

import { NewTicketDialog } from './new-ticket-dialog';
import { TicketPlus } from 'lucide-react';

export function Header() {
  return (
    <header className="flex items-center justify-between p-4 border-b shrink-0">
      <h1 className="text-2xl font-bold text-rainbow tracking-wider">
        Rainbow Tickets
      </h1>
      <NewTicketDialog>
        <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-accent text-accent-foreground hover:bg-accent/90 h-10 px-4 py-2">
          <TicketPlus className="h-4 w-4" />
          New Ticket
        </button>
      </NewTicketDialog>
    </header>
  );
}
