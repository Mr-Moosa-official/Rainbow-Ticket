export type TicketStatus = 'open' | 'in progress' | 'closed';

export type Note = {
  id: string;
  author: string;
  content: string;
  createdAt: Date;
};

export type Ticket = {
  id: string;
  title: string;
  description: string;
  status: TicketStatus;
  createdAt: Date;
  updatedAt: Date;
  notes: Note[];
};
