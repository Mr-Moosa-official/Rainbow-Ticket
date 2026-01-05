import type { Ticket } from '@/lib/types';

export const initialTickets: Ticket[] = [
  {
    id: 'TKT-001',
    title: 'Login issue on mobile app',
    description: 'Users are reporting that they are unable to log in to the mobile application since the last update. The app shows a "network error" message, but the connection is fine. This seems to be affecting both iOS and Android users.',
    status: 'open',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    notes: [
      {
        id: 'NOTE-001',
        author: 'Support Team',
        content: 'Investigating the issue. Seems to be related to the new authentication service.',
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000 + 10 * 60 * 1000),
      }
    ],
  },
  {
    id: 'TKT-002',
    title: 'Payment processing failed',
    description: 'A customer reported that their credit card payment was declined with a generic "payment failed" error. They have confirmed with their bank that there are no issues with the card.',
    status: 'in progress',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000 + 5 * 60 * 1000),
    notes: [
      {
        id: 'NOTE-002',
        author: 'Jane Doe',
        content: 'I have contacted the payment gateway provider. They are looking into it.',
        createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000 + 5 * 60 * 1000),
      }
    ],
  },
  {
    id: 'TKT-003',
    title: 'Feature request: Dark mode',
    description: 'A user has requested the implementation of a dark mode for the web dashboard to reduce eye strain during night-time use.',
    status: 'open',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    notes: [],
  },
  {
    id: 'TKT-004',
    title: 'Typo in the pricing page',
    description: 'There is a small typo on the pricing page. The "Pro" plan is listed as "Por" plan.',
    status: 'closed',
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000),
    notes: [
      {
        id: 'NOTE-003',
        author: 'Admin',
        content: 'Fixed. The change is now live.',
        createdAt: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000),
      }
    ],
  },
   {
    id: 'TKT-005',
    title: 'How to export data?',
    description: 'A user is asking for instructions on how to export their data to a CSV file. We should probably create a help article for this.',
    status: 'closed',
    createdAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 11 * 24 * 60 * 60 * 1000),
    notes: [
      {
        id: 'NOTE-004',
        author: 'Support Team',
        content: 'Replied to the user with instructions and created a draft for the help article.',
        createdAt: new Date(Date.now() - 11 * 24 * 60 * 60 * 1000),
      }
    ],
  },
];
