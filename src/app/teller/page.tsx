import { getQueueState, resetQueue } from '@/lib/queue';
import TellerControlCard from '@/components/TellerControlCard';
import { Button } from '@/components/ui/button';
import { RefreshCw } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

function ResetButton() {
  return (
    <form action={resetQueue}>
      <Button variant="destructive" size="sm">
        <RefreshCw className="mr-2 h-4 w-4" />
        Reiniciar Turnos
      </Button>
    </form>
  );
}

export default async function TellerDashboardPage() {
  const { tellers, queue } = await getQueueState();

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Panel de Cajeros</h1>
          <p className="text-muted-foreground">
            Gestione el flujo de clientes llamando al siguiente turno.
          </p>
        </div>
        <ResetButton />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Estado de la Cola</CardTitle>
          <CardDescription>
            Número de clientes en espera y próximos turnos.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex items-center gap-6 text-lg">
          <div>
            <span className="font-bold text-primary text-4xl">
              {queue.length}
            </span>{' '}
            <span className="text-muted-foreground">en espera</span>
          </div>
          <div className="text-muted-foreground">|</div>
          <div>
            <span className="font-semibold">Próximos: </span>
            <span>{queue.slice(0, 5).join(', ') || 'Ninguno'}</span>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {tellers.map((teller) => (
          <TellerControlCard
            key={teller.id}
            tellerId={teller.id}
            currentTicket={teller.currentTicket}
            isQueueEmpty={queue.length === 0}
          />
        ))}
      </div>
    </div>
  );
}
