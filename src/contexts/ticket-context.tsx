"use client";

import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import type { Ticket, Note, TicketStatus } from '@/lib/types';
import { initialTickets } from '@/lib/data';

type State = {
  tickets: Ticket[];
  selectedTicketId: string | null;
};

type Action =
  | { type: 'ADD_TICKET'; payload: Omit<Ticket, 'id' | 'createdAt' | 'updatedAt' | 'notes' | 'status'> }
  | { type: 'UPDATE_TICKET_STATUS'; payload: { id: string; status: TicketStatus } }
  | { type: 'ADD_NOTE'; payload: { ticketId: string; noteContent: string } }
  | { type: 'SELECT_TICKET'; payload: string | null };

const TicketContext = createContext<{
  state: State;
  dispatch: React.Dispatch<Action>;
  selectedTicket: Ticket | null;
} | undefined>(undefined);

function ticketReducer(state: State, action: Action): State {
  switch (action.type) {
    case 'ADD_TICKET': {
      const newTicket: Ticket = {
        id: `TKT-${String(state.tickets.length + 1).padStart(3, '0')}`,
        title: action.payload.title,
        description: action.payload.description,
        status: 'open',
        createdAt: new Date(),
        updatedAt: new Date(),
        notes: [],
      };
      return {
        ...state,
        tickets: [newTicket, ...state.tickets],
        selectedTicketId: newTicket.id,
      };
    }
    case 'UPDATE_TICKET_STATUS': {
      return {
        ...state,
        tickets: state.tickets.map((ticket) =>
          ticket.id === action.payload.id
            ? { ...ticket, status: action.payload.status, updatedAt: new Date() }
            : ticket
        ),
      };
    }
    case 'ADD_NOTE': {
      const newNote: Note = {
        id: `NOTE-${Date.now()}`,
        author: 'Support Staff',
        content: action.payload.noteContent,
        createdAt: new Date(),
      };
      return {
        ...state,
        tickets: state.tickets.map((ticket) =>
          ticket.id === action.payload.ticketId
            ? { ...ticket, notes: [...ticket.notes, newNote], updatedAt: new Date() }
            : ticket
        ),
      };
    }
    case 'SELECT_TICKET':
      return { ...state, selectedTicketId: action.payload };
    default:
      return state;
  }
}

export function TicketProvider({ children, initialData = initialTickets }: { children: ReactNode, initialData?: Ticket[] }) {
  const [state, dispatch] = useReducer(ticketReducer, { tickets: initialData, selectedTicketId: null });
  const selectedTicket = state.tickets.find(t => t.id === state.selectedTicketId) || null;

  return (
    <TicketContext.Provider value={{ state, dispatch, selectedTicket }}>
      {children}
    </TicketContext.Provider>
  );
}

export function useTicketContext() {
  const context = useContext(TicketContext);
  if (context === undefined) {
    throw new Error('useTicketContext must be used within a TicketProvider');
  }
  return context;
}
