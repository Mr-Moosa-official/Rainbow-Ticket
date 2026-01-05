'use client';

import { useTicketContext } from '@/contexts/ticket-context';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { formatDistanceToNow } from 'date-fns';
import { ScrollArea } from '@/components/ui/scroll-area';

export function TicketList() {
  const { state, dispatch } = useTicketContext();
  const { tickets, selectedTicketId } = state;

  const openTickets = tickets.filter((t) => t.status !== 'closed').sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());
  const closedTickets = tickets.filter((t) => t.status === 'closed').sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());

  const TicketCard = ({ ticket }: { ticket: (typeof tickets)[0] }) => (
    <Card
      className={cn(
        'cursor-pointer transition-all hover:shadow-accent/20 hover:shadow-lg',
        selectedTicketId === ticket.id ? 'border-accent' : 'border-card'
      )}
      onClick={() => dispatch({ type: 'SELECT_TICKET', payload: ticket.id })}
    >
      <CardHeader>
        <div className="flex justify-between items-start">
          <CardTitle className="text-base font-medium leading-tight pr-4 text-rainbow">{ticket.title}</CardTitle>
          <Badge 
            variant={ticket.status === 'open' ? 'destructive' : ticket.status === 'in progress' ? 'secondary' : 'default'}
            className={cn(
              'capitalize shrink-0',
              ticket.status === 'open' && 'bg-red-500/80 text-white',
              ticket.status === 'in progress' && 'bg-blue-500/80 text-white'
            )}
          >
            {ticket.status}
          </Badge>
        </div>
        <CardDescription className="text-xs pt-1">
          Last updated {formatDistanceToNow(ticket.updatedAt, { addSuffix: true })}
        </CardDescription>
      </CardHeader>
    </Card>
  );
  
  const TicketListContent = ({ tickets }: { tickets: (typeof openTickets) }) => {
    if (tickets.length === 0) {
      return (
        <div className="text-center text-muted-foreground p-8 h-full flex items-center justify-center">
          <p>No tickets here.</p>
        </div>
      );
    }
    return (
        <div className="space-y-3 p-1">
          {tickets.map((ticket) => (
            <TicketCard key={ticket.id} ticket={ticket} />
          ))}
        </div>
    );
  };


  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="p-4">
        <CardTitle className="text-rainbow">All Tickets</CardTitle>
      </CardHeader>
      <CardContent className="p-0 flex-1 overflow-hidden">
        <Tabs defaultValue="open" className="h-full flex flex-col">
          <TabsList className="mx-4">
            <TabsTrigger value="open">Open</TabsTrigger>
            <TabsTrigger value="closed">Closed</TabsTrigger>
          </TabsList>
          <TabsContent value="open" className="flex-1 mt-0 overflow-hidden">
             <ScrollArea className="h-full">
                <TicketListContent tickets={openTickets} />
            </ScrollArea>
          </TabsContent>
          <TabsContent value="closed" className="flex-1 mt-0 overflow-hidden">
            <ScrollArea className="h-full">
                <TicketListContent tickets={closedTickets} />
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
