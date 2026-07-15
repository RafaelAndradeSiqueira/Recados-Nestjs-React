import { useMemo, useState } from "react";
import { PencilLineIcon } from "lucide-react";
import { useAuth } from "@/contexts/auth-context";
import { useRecados } from "@/hooks/use-recados";
import { mensagemDeErro } from "@/lib/api-error";
import { useTitulo } from "@/lib/use-titulo";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MuralSkeleton } from "@/components/recados/mural-skeleton";
import { NovoRecadoDialog } from "@/components/recados/novo-recado-dialog";
import { RecadoSlip } from "@/components/recados/recado-slip";

const POR_PAGINA = 10;

type Filtro = "todos" | "para-voce" | "seus";

export default function MuralPage() {
  useTitulo("Mural");
  const { usuario } = useAuth();
  const [pagina, setPagina] = useState(0);
  const [filtro, setFiltro] = useState<Filtro>("todos");

  const recados = useRecados({
    limit: POR_PAGINA,
    offset: pagina * POR_PAGINA,
  });

  const visiveis = useMemo(() => {
    const todos = recados.data ?? [];
    if (filtro === "para-voce") {
      return todos.filter((r) => r.para?.id === usuario?.id);
    }
    if (filtro === "seus") {
      return todos.filter((r) => r.de?.id === usuario?.id);
    }
    return todos;
  }, [recados.data, filtro, usuario?.id]);

  const podeAvancar =
    !recados.isPlaceholderData && (recados.data?.length ?? 0) === POR_PAGINA;

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black tracking-[0.14em] uppercase">
            Mural
          </h1>
          <p className="rotulo mt-1">os recados de todo mundo, pendurados</p>
        </div>

        <NovoRecadoDialog>
          <Button>
            <PencilLineIcon />
            Deixar recado
          </Button>
        </NovoRecadoDialog>
      </div>

      <Tabs
        value={filtro}
        onValueChange={(valor) => setFiltro(valor as Filtro)}
        className="mt-6"
      >
        <TabsList>
          <TabsTrigger value="todos">Todos</TabsTrigger>
          <TabsTrigger value="para-voce">Para você</TabsTrigger>
          <TabsTrigger value="seus">Escritos por você</TabsTrigger>
          {filtro !== "todos" && (
            <span className="rotulo ml-auto hidden pb-2 opacity-60 sm:block">
              filtrando esta página
            </span>
          )}
        </TabsList>
      </Tabs>

      <div className="mt-5">
        {recados.isPending && <MuralSkeleton />}

        {recados.isError && (
          <div className="slip border-dashed p-8 text-center">
            <p className="font-hand text-2xl text-tinta/75">
              o mural não respondeu...
            </p>
            <p className="mt-2 text-sm text-tinta/60">
              {mensagemDeErro(recados.error)}
            </p>
            <Button
              variant="outline"
              className="mt-5"
              onClick={() => recados.refetch()}
            >
              Tentar de novo
            </Button>
          </div>
        )}

        {recados.isSuccess && visiveis.length === 0 && (
          <div className="slip border-dashed p-10 text-center">
            <p className="font-hand text-2xl text-tinta/75">
              {filtro === "todos"
                ? "nada pendurado por aqui ainda..."
                : "nada nessa aba, nesta página."}
            </p>
            {filtro === "todos" && pagina === 0 && (
              <NovoRecadoDialog>
                <Button variant="secondary" className="mt-5">
                  <PencilLineIcon />
                  Deixar o primeiro
                </Button>
              </NovoRecadoDialog>
            )}
          </div>
        )}

        {recados.isSuccess && visiveis.length > 0 && usuario && (
          <div
            className={cn(
              "grid gap-3 transition-opacity",
              recados.isPlaceholderData && "opacity-50",
            )}
          >
            {visiveis.map((recado) => (
              <RecadoSlip key={recado.id} recado={recado} meuId={usuario.id} />
            ))}
          </div>
        )}
      </div>

      <div className="mt-8 flex items-center justify-between gap-3">
        <Button
          variant="outline"
          size="sm"
          disabled={pagina === 0}
          onClick={() => setPagina((p) => Math.max(0, p - 1))}
        >
          ← Anterior
        </Button>
        <span className="rotulo">página {pagina + 1}</span>
        <Button
          variant="outline"
          size="sm"
          disabled={!podeAvancar}
          onClick={() => setPagina((p) => p + 1)}
        >
          Próxima →
        </Button>
      </div>
    </div>
  );
}
