import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useAuth } from "@/contexts/auth-context";
import { useRemoverPessoa } from "@/hooks/use-pessoas";
import { mensagemDeErro } from "@/lib/api-error";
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
import { buttonVariants } from "@/components/ui/button";

interface ExcluirContaDialogProps {
  pessoaId: number;
  aberto: boolean;
  onAbertoChange: (aberto: boolean) => void;
}

export function ExcluirContaDialog({
  pessoaId,
  aberto,
  onAbertoChange,
}: ExcluirContaDialogProps) {
  const removerPessoa = useRemoverPessoa();
  const { sair } = useAuth();
  const navigate = useNavigate();

  function aoConfirmar() {
    removerPessoa.mutate(pessoaId, {
      onSuccess: () => {
        toast("Ficha rasgada. Até uma próxima!");
        sair();
        navigate("/login", { replace: true });
      },
      onError: (erro) => toast.error(mensagemDeErro(erro)),
    });
  }

  return (
    <AlertDialog open={aberto} onOpenChange={onAbertoChange}>
      <AlertDialogContent>
        <div className="faixa-carimbo">atenção</div>
        <div className="p-5 sm:p-6">
          <AlertDialogHeader>
            <AlertDialogTitle>Rasgar sua ficha?</AlertDialogTitle>
            <AlertDialogDescription>
              Sua conta sai do fichário e todos os recados que você escreveu
              ou recebeu vão para o lixo junto. Não tem como desfazer.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="mt-5">
            <AlertDialogCancel>Deixa pra lá</AlertDialogCancel>
            <AlertDialogAction
              className={buttonVariants({ variant: "destructive" })}
              disabled={removerPessoa.isPending}
              onClick={(evento) => {
                evento.preventDefault(); // segura o dialog aberto até a resposta
                aoConfirmar();
              }}
            >
              {removerPessoa.isPending ? "Rasgando..." : "Excluir minha conta"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
