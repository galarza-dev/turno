'use server';

import { revalidatePath } from 'next/cache';

// NOTE: This is a simple in-memory store.
// In a real-world application, you would use a database (e.g., Firestore, Redis)
// to persist the state across server instances and deployments.

interface Teller {
  id: number;
  currentTicket: number | null;
}

interface QueueState {
  tellers: Teller[];
  queue: number[];
  nextTicketNumber: number;
}

// Initialize the state
let state: QueueState = {
  tellers: [
    { id: 1, currentTicket: null },
    { id: 2, currentTicket: null },
    { id: 3, currentTicket: null },
    { id: 4, currentTicket: null },
  ],
  queue: [],
  nextTicketNumber: 1,
};

// Action to get the current state
export async function getQueueState() {
  return JSON.parse(JSON.stringify(state)) as QueueState;
}

// Action for a customer to generate a new ticket
export async function generateTicket(
  _previousState: { ticketNumber: number | null; error: string | null },
  _formData: FormData
) {
  try {
    const newTicket = state.nextTicketNumber;
    state.queue.push(newTicket);
    state.nextTicketNumber++;

    revalidatePath('/');
    revalidatePath('/customer');

    return { ticketNumber: newTicket, error: null };
  } catch (e) {
    return { ticketNumber: null, error: 'Failed to generate ticket.' };
  }
}

// Action for a teller to call the next ticket
export async function callNextTicket(tellerId: number) {
  const teller = state.tellers.find((t) => t.id === tellerId);
  if (!teller) {
    // This should not happen in normal operation
    console.error(`Teller with id ${tellerId} not found.`);
    return;
  }

  const nextTicket = state.queue.shift();
  teller.currentTicket = nextTicket ?? null;

  revalidatePath('/');
  revalidatePath('/teller');
}

// Action to reset the entire queue and tellers (for demo purposes)
export async function resetQueue() {
  state = {
    tellers: [
      { id: 1, currentTicket: null },
      { id: 2, currentTicket: null },
      { id: 3, currentTicket: null },
      { id: 4, currentTicket: null },
    ],
    queue: [],
    nextTicketNumber: 1,
  };

  revalidatePath('/');
  revalidatePath('/teller');
  revalidatePath('/customer');
}
