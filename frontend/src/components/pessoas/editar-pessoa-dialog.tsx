import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { useAtualizarPessoa } from "@/hooks/use-pessoas";
import { mensagemDeErro } from "@/lib/api-error";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFaixa,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import type { Pessoa } from "@/types/pessoa";

// espelha as regras do backend: nome e senha com pelo menos 6 caracteres
const schema = z.object({
  nome: z.string().trim().min(6, "O servidor pede um nome com 6+ caracteres."),
  password: z
    .string()
    .min(6, "A nova senha precisa de pelo menos 6 caracteres.")
    .or(z.literal("")),
});

type ValoresDoForm = z.infer<typeof schema>;

interface EditarPessoaDialogProps {
  pessoa: Pessoa;
  aberto: boolean;
  onAbertoChange: (aberto: boolean) => void;
}

export function EditarPessoaDialog({
  pessoa,
  aberto,
  onAbertoChange,
}: EditarPessoaDialogProps) {
  const atualizarPessoa = useAtualizarPessoa();

  const form = useForm<ValoresDoForm>({
    resolver: zodResolver(schema),
    defaultValues: { nome: pessoa.nome, password: "" },
  });

  useEffect(() => {
    if (aberto) form.reset({ nome: pessoa.nome, password: "" });
  }, [aberto, pessoa.nome, form]);

  function aoEnviar(valores: ValoresDoForm) {
    atualizarPessoa.mutate(
      {
        id: pessoa.id,
        nome: valores.nome.trim(),
        password: valores.password || undefined,
      },
      {
        onSuccess: () => {
          toast.success("Ficha atualizada.");
          onAbertoChange(false);
        },
        onError: (erro) => toast.error(mensagemDeErro(erro)),
      },
    );
  }

  return (
    <Dialog open={aberto} onOpenChange={onAbertoChange}>
      <DialogContent>
        <DialogFaixa>ficha nº {pessoa.id}</DialogFaixa>
        <div className="p-5 sm:p-6">
          <DialogHeader>
            <DialogTitle>Atualizar sua ficha</DialogTitle>
            <DialogDescription>
              O email fica como está — o fichário não troca de chave.
            </DialogDescription>
          </DialogHeader>

          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(aoEnviar)}
              className="mt-5 grid gap-5"
            >
              <FormField
                control={form.control}
                name="nome"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nome</FormLabel>
                    <FormControl>
                      <Input
                        autoComplete="name"
                        className="font-hand text-xl md:text-xl"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nova senha</FormLabel>
                    <FormControl>
                      <Input
                        type="password"
                        autoComplete="new-password"
                        placeholder="••••••"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Deixe em branco para manter a atual.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex justify-end gap-2">
                <DialogClose asChild>
                  <Button type="button" variant="ghost">
                    Cancelar
                  </Button>
                </DialogClose>
                <Button type="submit" disabled={atualizarPessoa.isPending}>
                  {atualizarPessoa.isPending ? "Salvando..." : "Salvar ficha"}
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
