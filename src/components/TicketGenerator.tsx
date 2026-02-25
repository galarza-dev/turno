'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { generateTicket } from '@/lib/queue';
import { Button } from './ui/button';
import { Ticket, Loader } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { useEffect, useRef } from 'react';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      disabled={pending}
      className="w-full text-lg font-bold bg-accent text-accent-foreground hover:bg-accent/90"
      size="lg"
    >
      {pending ? (
        <Loader className="animate-spin" />
      ) : (
        <Ticket className="mr-2" />
      )}
      Generar Turno
    </Button>
  );
}

export default function TicketGenerator() {
  const [state, formAction] = useFormState(generateTicket, {
    ticketNumber: null,
    error: null,
  });
  const ticketDisplayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.ticketNumber && ticketDisplayRef.current) {
        ticketDisplayRef.current.classList.remove('animate-pop-in');
        void ticketDisplayRef.current.offsetWidth; // Trigger reflow
        ticketDisplayRef.current.classList.add('animate-pop-in');
    }
  }, [state.ticketNumber]);


  return (
    <div className="space-y-6">
      <form action={formAction}>
        <SubmitButton />
      </form>

      {state.ticketNumber !== null && (
        <Card className="text-center bg-primary text-primary-foreground">
          <CardContent className="p-6">
            <p className="text-sm font-medium uppercase tracking-wider mb-2">
              Su número de turno
            </p>
            <div ref={ticketDisplayRef} className="text-6xl font-extrabold animate-pop-in">
              {state.ticketNumber.toString().padStart(3, '0')}
            </div>
            <p className="mt-4 text-sm text-primary-foreground/80">
              Por favor, espere a ser llamado.
            </p>
          </CardContent>
        </Card>
      )}

      {state.error && (
        <p className="text-destructive text-sm font-medium">{state.error}</p>
      )}
    </div>
  );
}
