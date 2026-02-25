import { getQueueState } from '@/lib/queue';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users } from 'lucide-react';
import AppHeader from '@/components/AppHeader';
import { Separator } from '@/components/ui/separator';
import Link from 'next/link';

function TicketNumber({ ticket }: { ticket: number | null }) {
  return (
    <div
      key={ticket}
      className="text-7xl md:text-8xl font-extrabold text-primary animate-pop-in"
    >
      {ticket ? ticket.toString().padStart(3, '0') : '-'}
    </div>
  );
}

export default async function PublicDisplayPage() {
  const { tellers, queue } = await getQueueState();

  return (
    <div className="flex flex-col min-h-screen">
      <AppHeader />
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-primary mb-2">
            Turnos Actuales
          </h1>
          <p className="text-muted-foreground">
            Por favor, espere a que su número aparezca en pantalla.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {tellers.map((teller) => (
            <Card
              key={teller.id}
              className="text-center shadow-lg hover:shadow-xl transition-shadow duration-300 border-2 border-transparent"
            >
              <CardHeader>
                <CardTitle className="text-2xl font-semibold text-muted-foreground">
                  Caja {teller.id}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <TicketNumber ticket={teller.currentTicket} />
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="max-w-md mx-auto shadow-md">
          <CardContent className="p-6 flex items-center justify-center gap-4">
            <Users className="w-8 h-8 text-primary" />
            <span className="text-2xl font-medium">Personas en espera:</span>
            <span className="text-3xl font-bold text-primary">
              {queue.length}
            </span>
          </CardContent>
        </Card>
      </main>
      <footer className="py-4">
        <Separator className="mb-4" />
        <div className="container mx-auto px-4 text-center text-muted-foreground text-sm">
          <p>
            ¿Necesita un turno o es un cajero? Visite nuestras páginas de
            servicio.
          </p>
          <div className="flex justify-center gap-4 mt-2">
            <Link
              href="/customer"
              className="text-primary hover:underline font-medium"
            >
              Portal del Cliente
            </Link>
            <Link
              href="/teller"
              className="text-primary hover:underline font-medium"
            >
              Portal del Cajero
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
