import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeftIcon,
  PencilLineIcon,
  StampIcon,
  Trash2Icon,
} from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/contexts/auth-context";
import {
  useAtualizarRecado,
  useExcluirRecado,
  useRecado,
} from "@/hooks/use-recados";
import { mensagemDeErro } from "@/lib/api-error";
import { dataComHora } from "@/lib/datas";
import { useTitulo } from "@/lib/use-titulo";
import { cn } from "@/lib/utils";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button, buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Carimbo } from "@/components/recados/carimbo";
import { EditarRecadoDialog } from "@/components/recados/editar-recado-dialog";

function CampoDoSlip({
  titulo,
  valor,
  destaque = false,
}: {
  titulo: string;
  valor: string;
  destaque?: boolean;
}) {
  return (
    <div className="grid gap-0.5">
      <span className="rotulo">{titulo}</span>
      <span
        className={cn(
          "truncate text-sm font-semibold",
          destaque && "text-caneta",
        )}
      >
        {valor}
      </span>
    </div>
  );
}

export default function RecadoDetalhePage() {
  useTitulo("Recado");
  const { id } = useParams();
  const recadoId = Number(id);
  const navigate = useNavigate();
  const { usuario } = useAuth();

  const recado = useRecado(recadoId);
  const atualizarRecado = useAtualizarRecado();
  const excluirRecado = useExcluirRecado();

  const [editando, setEditando] = useState(false);
  const [confirmandoExclusao, setConfirmandoExclusao] = useState(false);
  const [carimboAnimado, setCarimboAnimado] = useState(false);

  const souDestinatario = recado.data?.para?.id === usuario?.id;
  const souRemetente = recado.data?.de?.id === usuario?.id;
  const participo = souDestinatario || souRemetente;

  function alternarLido() {
    if (!recado.data) return;
    const novoLido = !recado.data.lido;

    atualizarRecado.mutate(
      { id: recado.data.id, lido: novoLido },
      {
        onSuccess: () => {
          setCarimboAnimado(true);
          toast.success(
            novoLido ? "Carimbado: lido." : "Voltou para não lido.",
          );
        },
        onError: (erro) => toast.error(mensagemDeErro(erro)),
      },
    );
  }

  function excluir() {
    if (!recado.data) return;

    excluirRecado.mutate(recado.data.id, {
      onSuccess: () => {
        toast("Recado rasgado do bloco.");
        navigate("/mural", { replace: true });
      },
      onError: (erro) => toast.error(mensagemDeErro(erro)),
    });
  }

  return (
    <div>
      <Link
        to="/mural"
        className="rotulo inline-flex items-center gap-1.5 transition-colors hover:text-tinta"
      >
        <ArrowLeftIcon className="size-3.5" />
        voltar ao mural
      </Link>

      {recado.isPending && (
        <div className="slip mt-4 p-6 sm:p-8" aria-hidden="true">
          <div className="flex justify-between gap-4">
            <Skeleton className="h-9 w-52" />
            <Skeleton className="h-9 w-40" />
          </div>
          <Skeleton className="mt-8 h-7 w-full" />
          <Skeleton className="mt-3 h-7 w-2/3" />
          <Skeleton className="mt-8 h-4 w-40" />
        </div>
      )}

      {recado.isError && (
        <div className="slip mt-4 border-dashed p-10 text-center">
          <p className="font-hand text-2xl text-tinta/75">
            esse recado voou do bloco...
          </p>
          <p className="mt-2 text-sm text-tinta/60">
            {mensagemDeErro(recado.error, "Recado não encontrado.")}
          </p>
          <Button asChild variant="outline" className="mt-5">
            <Link to="/mural">Voltar ao mural</Link>
          </Button>
        </div>
      )}

      {recado.data && (
        <>
          <article className="slip mt-4 p-6 sm:p-8">
            <header className="grid gap-4 sm:grid-cols-[1fr_1fr_auto] sm:gap-8">
              <CampoDoSlip
                titulo="para"
                valor={
                  souDestinatario
                    ? "você"
                    : (recado.data.para?.nome ?? "ficha rasgada")
                }
                destaque={souDestinatario}
              />
              <CampoDoSlip
                titulo="de"
                valor={
                  souRemetente
                    ? "você"
                    : (recado.data.de?.nome ?? "ficha rasgada")
                }
                destaque={souRemetente}
              />
              <CampoDoSlip
                titulo="data"
                valor={dataComHora(recado.data.data)}
              />
            </header>

            <p className="pauta mt-8 min-h-[6.75rem] px-1 font-hand text-[1.7rem] leading-[2.25rem] whitespace-pre-wrap text-tinta">
              {recado.data.texto}
            </p>

            <footer className="mt-8 flex items-end justify-between gap-4">
              <div className="grid gap-1">
                <span className="text-[0.7rem] font-semibold tracking-[0.12em] text-tinta/40 uppercase">
                  nº {recado.data.id}
                </span>
                {recado.data.createdAt && (
                  <span className="text-[0.7rem] text-tinta/45">
                    escrito em {dataComHora(recado.data.createdAt)}
                  </span>
                )}
              </div>
              <Carimbo lido={recado.data.lido} animado={carimboAnimado} />
            </footer>
          </article>

          {participo && (
            <div className="mt-4 flex flex-wrap justify-end gap-2">
              {souDestinatario && (
                <Button
                  variant="outline"
                  onClick={alternarLido}
                  disabled={atualizarRecado.isPending}
                >
                  <StampIcon />
                  {recado.data.lido
                    ? "Marcar como não lido"
                    : "Carimbar como lido"}
                </Button>
              )}
              {souRemetente && (
                <Button variant="outline" onClick={() => setEditando(true)}>
                  <PencilLineIcon />
                  Reescrever
                </Button>
              )}
              <Button
                variant="ghost"
                className="text-carimbo hover:bg-carimbo/10"
                onClick={() => setConfirmandoExclusao(true)}
              >
                <Trash2Icon />
                Excluir
              </Button>
            </div>
          )}

          <EditarRecadoDialog
            recado={recado.data}
            aberto={editando}
            onAbertoChange={setEditando}
          />

          <AlertDialog
            open={confirmandoExclusao}
            onOpenChange={setConfirmandoExclusao}
          >
            <AlertDialogContent>
              <div className="faixa-carimbo">atenção</div>
              <div className="p-5 sm:p-6">
                <AlertDialogHeader>
                  <AlertDialogTitle>Rasgar este recado?</AlertDialogTitle>
                  <AlertDialogDescription>
                    Ele sai do mural para sempre — quem ainda não leu, não lê
                    mais.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter className="mt-5">
                  <AlertDialogCancel>Deixa pra lá</AlertDialogCancel>
                  <AlertDialogAction
                    className={buttonVariants({ variant: "destructive" })}
                    disabled={excluirRecado.isPending}
                    onClick={(evento) => {
                      evento.preventDefault();
                      excluir();
                    }}
                  >
                    {excluirRecado.isPending ? "Rasgando..." : "Excluir"}
                  </AlertDialogAction>
                </AlertDialogFooter>
              </div>
            </AlertDialogContent>
          </AlertDialog>
        </>
      )}
    </div>
  );
}
