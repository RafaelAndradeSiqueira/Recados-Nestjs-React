import { Link } from "react-router-dom";
import { useTitulo } from "@/lib/use-titulo";
import { Button } from "@/components/ui/button";

export default function NaoEncontradoPage() {
  useTitulo("Página não encontrada");

  return (
    <div className="grid min-h-dvh place-items-center px-4">
      <main className="slip w-full max-w-sm border-dashed p-10 text-center">
        <p className="rotulo">erro 404</p>
        <p className="mt-3 font-hand text-3xl leading-tight text-tinta/80">
          essa página caiu do bloco e ninguém achou.
        </p>
        <Button asChild variant="outline" className="mt-6">
          <Link to="/mural">Voltar ao mural</Link>
        </Button>
      </main>
    </div>
  );
}
