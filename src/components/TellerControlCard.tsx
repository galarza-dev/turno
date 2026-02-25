'use client';

import { useFormStatus } from 'react-dom';
import { callNextTicket } from '@/lib/queue';
import { Button } from './ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from './ui/card';
import { ArrowRight, Loader } from 'lucide-react';

interface TellerControlCardProps {
  tellerId: number;
  currentTicket: number | null;
  isQueueEmpty: boolean;
}

function CallNextButton({ isQueueEmpty }: { isQueueEmpty: boolean }) {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      disabled={pending || isQueueEmpty}
      className="w-full bg-primary hover:bg-primary/90"
    >
      {pending ? (
        <>
          <Loader className="mr-2 h-4 w-4 animate-spin" />
          Llamando...
        </>
      ) : (
        <>
          Llamar Siguiente
          <ArrowRight className="ml-2 h-4 w-4" />
        </>
      )}
    </Button>
  );
}

export default function TellerControlCard({
  tellerId,
  currentTicket,
  isQueueEmpty,
}: TellerControlCardProps) {
  const callNextTicketForTeller = callNextTicket.bind(null, tellerId);

  return (
    <Card className="flex flex-col justify-between text-center shadow-lg">
      <CardHeader>
        <CardTitle className="text-xl font-semibold text-muted-foreground">
          Caja {tellerId}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-1">Atendiendo Turno</p>
        <div className="text-6xl font-bold text-primary">
          {currentTicket ? currentTicket.toString().padStart(3, '0') : '-'}
        </div>
      </CardContent>
      <CardFooter>
        <form action={callNextTicketForTeller} className="w-full">
          <CallNextButton isQueueEmpty={isQueueEmpty} />
        </form>
      </CardFooter>
    </Card>
  );
}
