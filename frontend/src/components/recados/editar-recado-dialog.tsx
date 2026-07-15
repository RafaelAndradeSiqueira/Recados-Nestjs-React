import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { useAtualizarRecado } from "@/hooks/use-recados";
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
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import type { Recado } from "@/types/recado";

const TAMANHO_MAXIMO = 255;

const schema = z.object({
  texto: z
    .string()
    .trim()
    .min(1, "O recado não pode ficar em branco.")
    .max(TAMANHO_MAXIMO, "O papelzinho só comporta 255 caracteres."),
});

type ValoresDoForm = z.infer<typeof schema>;

interface EditarRecadoDialogProps {
  recado: Recado;
  aberto: boolean;
  onAbertoChange: (aberto: boolean) => void;
}

export function EditarRecadoDialog({
  recado,
  aberto,
  onAbertoChange,
}: EditarRecadoDialogProps) {
  const atualizarRecado = useAtualizarRecado();

  const form = useForm<ValoresDoForm>({
    resolver: zodResolver(schema),
    defaultValues: { texto: recado.texto },
  });

  useEffect(() => {
    if (aberto) form.reset({ texto: recado.texto });
  }, [aberto, recado.texto, form]);

  function aoEnviar(valores: ValoresDoForm) {
    atualizarRecado.mutate(
      { id: recado.id, texto: valores.texto.trim() },
      {
        onSuccess: () => {
          toast.success("Recado reescrito.");
          onAbertoChange(false);
        },
        onError: (erro) => toast.error(mensagemDeErro(erro)),
      },
    );
  }

  return (
    <Dialog open={aberto} onOpenChange={onAbertoChange}>
      <DialogContent>
        <DialogFaixa>recado nº {recado.id}</DialogFaixa>
        <div className="p-5 sm:p-6">
          <DialogHeader>
            <DialogTitle>Reescrever o recado</DialogTitle>
            <DialogDescription>
              Para {recado.para?.nome ?? "alguém que já saiu do bloco"} — o
              restante da fichinha fica como está.
            </DialogDescription>
          </DialogHeader>

          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(aoEnviar)}
              className="mt-5 grid gap-5"
            >
              <FormField
                control={form.control}
                name="texto"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Recado</FormLabel>
                    <FormControl>
                      <Textarea
                        rows={4}
                        maxLength={TAMANHO_MAXIMO}
                        className="pauta min-h-[9rem] px-1 font-hand text-[1.4rem] text-tinta"
                        {...field}
                      />
                    </FormControl>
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
                <Button type="submit" disabled={atualizarRecado.isPending}>
                  {atualizarRecado.isPending ? "Salvando..." : "Salvar"}
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
