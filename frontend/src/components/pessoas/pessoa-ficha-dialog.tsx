import { useAuth } from "@/contexts/auth-context";
import { usePessoa } from "@/hooks/use-pessoas";
import { mensagemDeErro } from "@/lib/api-error";
import { dataCurta } from "@/lib/datas";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFaixa,
  DialogTitle,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";

interface PessoaFichaDialogProps {
  pessoaId: number | null;
  onFechar: () => void;
}

function CampoDaFicha({ titulo, valor }: { titulo: string; valor: string }) {
  return (
    <div className="grid gap-1 border-b border-tinta/15 pb-2">
      <span className="rotulo">{titulo}</span>
      <span className="truncate text-sm font-medium">{valor}</span>
    </div>
  );
}

/** A ficha da pessoa como sai do fichário — consome GET /pessoas/:id. */
export function PessoaFichaDialog({
  pessoaId,
  onFechar,
}: PessoaFichaDialogProps) {
  const { usuario } = useAuth();
  const pessoa = usePessoa(pessoaId);

  return (
    <Dialog open={pessoaId !== null} onOpenChange={(aberto) => !aberto && onFechar()}>
      <DialogContent>
        <DialogFaixa>ficha{pessoaId !== null && ` nº ${pessoaId}`}</DialogFaixa>
        <div className="p-5 sm:p-6">
          {pessoa.isPending && (
            <div className="grid gap-4">
              <Skeleton className="h-9 w-2/3" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
            </div>
          )}

          {pessoa.isError && (
            <>
              <DialogTitle>Ficha fora do lugar</DialogTitle>
              <DialogDescription className="mt-2">
                {mensagemDeErro(pessoa.error, "Não deu para abrir essa ficha.")}
              </DialogDescription>
            </>
          )}

          {pessoa.data && (
            <>
              <DialogTitle className="font-hand text-[2.1rem] leading-none font-semibold">
                {pessoa.data.nome}
              </DialogTitle>
              <DialogDescription className="sr-only">
                Ficha de {pessoa.data.nome}
              </DialogDescription>
              {pessoa.data.id === usuario?.id && (
                <p className="rotulo mt-1 text-caneta">essa ficha é sua</p>
              )}

              <div className="mt-6 grid gap-4">
                <CampoDaFicha titulo="email" valor={pessoa.data.email} />
                {pessoa.data.createdAt && (
                  <CampoDaFicha
                    titulo="no bloco desde"
                    valor={dataCurta(pessoa.data.createdAt)}
                  />
                )}
                {pessoa.data.updatedAt && (
                  <CampoDaFicha
                    titulo="última atualização"
                    valor={dataCurta(pessoa.data.updatedAt)}
                  />
                )}
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
