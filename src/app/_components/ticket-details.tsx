'use client';

import { useTicketContext } from '@/contexts/ticket-context';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import type { TicketStatus } from '@/lib/types';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { format } from 'date-fns';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Send, UserCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

const noteSchema = z.object({
  content: z.string().min(1, 'Reply cannot be empty.'),
});

export function TicketDetails() {
  const { selectedTicket, dispatch } = useTicketContext();
  const { toast } = useToast();
  
  const form = useForm<z.infer<typeof noteSchema>>({
    resolver: zodResolver(noteSchema),
    defaultValues: { content: '' },
  });

  if (!selectedTicket) return null;

  const handleStatusChange = (status: TicketStatus) => {
    dispatch({ type: 'UPDATE_TICKET_STATUS', payload: { id: selectedTicket.id, status } });
    toast({
        title: "Status Updated",
        description: `Ticket status changed to "${status}".`,
    });
  };

  const onNoteSubmit = (values: z.infer<typeof noteSchema>) => {
    dispatch({ type: 'ADD_NOTE', payload: { ticketId: selectedTicket.id, noteContent: values.content } });
    form.reset();
    toast({
        title: "Reply Added",
        description: "Your reply has been added to the ticket.",
    });
  };

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="flex-row items-start justify-between">
        <div>
          <CardTitle className="text-2xl mb-2 text-rainbow">{selectedTicket.title}</CardTitle>
          <CardDescription>
            Opened on {format(selectedTicket.createdAt, 'PPP')}
          </CardDescription>
        </div>
        <Select onValueChange={handleStatusChange} defaultValue={selectedTicket.status}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Set status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="open">Open</SelectItem>
            <SelectItem value="in progress">In Progress</SelectItem>
            <SelectItem value="closed">Closed</SelectItem>
          </SelectContent>
        </Select>
      </CardHeader>
      
      <ScrollArea className="flex-1">
        <CardContent className="space-y-6">
          <div>
            <h3 className="font-semibold mb-2 text-rainbow">Description</h3>
            <p className="text-muted-foreground whitespace-pre-wrap">{selectedTicket.description}</p>
          </div>
          <Separator />
          <div>
            <h3 className="font-semibold mb-4 text-rainbow">Internal Notes & Replies</h3>
            <div className="space-y-4">
              {selectedTicket.notes.map((note, index) => (
                <div key={note.id} className="flex items-start gap-3 animate-in fade-in-0 duration-500">
                    <UserCircle className="w-8 h-8 text-muted-foreground shrink-0 mt-1" />
                    <div className="w-full">
                        <div className="flex items-center justify-between">
                            <p className="font-semibold text-sm">{note.author}</p>
                            <p className="text-xs text-muted-foreground">{format(note.createdAt, 'PPp')}</p>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">{note.content}</p>
                    </div>
                </div>
              ))}
              {selectedTicket.notes.length === 0 && (
                <p className="text-muted-foreground text-sm text-center py-4">No notes yet.</p>
              )}
            </div>
          </div>
        </CardContent>
      </ScrollArea>
      
      <CardFooter className="p-4 border-t">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onNoteSubmit)} className="w-full flex items-start gap-2">
            <FormField
              control={form.control}
              name="content"
              render={({ field }) => (
                <FormItem className="flex-1">
                  <FormControl>
                    <Textarea placeholder="Type your reply..." {...field} className="min-h-[40px]"/>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" size="icon" className="shrink-0 bg-accent hover:bg-accent/90">
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </Form>
      </CardFooter>
    </Card>
  );
}
