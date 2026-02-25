import AIAssistant from '@/components/AIAssistant';
import TicketGenerator from '@/components/TicketGenerator';
import { Separator } from '@/components/ui/separator';

export default function CustomerPage() {
  return (
    <div className="flex flex-col md:flex-row gap-8 h-full">
      <div className="w-full md:w-1/3 space-y-6">
        <div className="p-6 bg-card rounded-lg shadow-md">
           <h2 className="text-2xl font-bold text-primary mb-4">
            Obtener Turno
          </h2>
          <p className="text-muted-foreground mb-6">
            Presione el botón para generar un nuevo número de turno.
          </p>
          <TicketGenerator />
        </div>
      </div>

      <Separator orientation="vertical" className="hidden md:block h-auto" />
      <Separator orientation="horizontal" className="block md:hidden" />

      <div className="w-full md:w-2/3">
        <AIAssistant />
      </div>
    </div>
  );
}
