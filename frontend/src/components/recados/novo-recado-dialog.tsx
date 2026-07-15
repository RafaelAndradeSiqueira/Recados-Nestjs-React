import { useState, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { useAuth } from "@/contexts/auth-context";
import { usePessoas } from "@/hooks/use-pessoas";
import { useCriarRecado } from "@/hooks/use-recados";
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
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const TAMANHO_MAXIMO = 255; // varchar(255) no backend

const schema = z.object({
  para: z.string().min(1, "Escolha quem vai receber."),
  texto: z
    .string()
    .trim()
    .min(1, "Escreva alguma coisa antes de pendurar no mural.")
    .max(TAMANHO_MAXIMO, "O papelzinho só comporta 255 caracteres."),
});

type ValoresDoForm = z.infer<typeof schema>;

export function NovoRecadoDialog({ children }: { children: ReactNode }) {
  const [aberto, setAberto] = useState(false);
  const { usuario } = useAuth();
  const pessoas = usePessoas();
  const criarRecado = useCriarRecado();
  const navigate = useNavigate();

  const form = useForm<ValoresDoForm>({
    resolver: zodResolver(schema),
    defaultValues: { para: "", texto: "" },
  });

  const texto = form.watch("texto");

  function aoMudarAbertura(aberto: boolean) {
    setAberto(aberto);
    if (!aberto) form.reset();
  }

  function aoEnviar(valores: ValoresDoForm) {
    criarRecado.mutate(
      { texto: valores.texto.trim(), para: Number(valores.para) },
      {
        onSuccess: (recado) => {
          toast.success("Recado pendurado no mural.");
          aoMudarAbertura(false);
          // o mural lista na ordem do bloco (mais antigos primeiro),
          // então leva direto até a fichinha recém-pendurada
          navigate(`/recados/${recado.id}`);
        },
        onError: (erro) => toast.error(mensagemDeErro(erro)),
      },
    );
  }

  return (
    <Dialog open={aberto} onOpenChange={aoMudarAbertura}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent>
        <DialogFaixa>recado</DialogFaixa>
        <div className="p-5 sm:p-6">
          <DialogHeader>
            <DialogTitle>Deixar um recado</DialogTitle>
            <DialogDescription>
              Ele fica pendurado no mural, à vista de todo mundo.
            </DialogDescription>
          </DialogHeader>

          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(aoEnviar)}
              className="mt-5 grid gap-5"
            >
              <FormField
                control={form.control}
                name="para"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Para</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      value={field.value}
                      disabled={pessoas.isPending}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue
                            placeholder={
                              pessoas.isPending
                                ? "abrindo o fichário..."
                                : "quem vai receber?"
                            }
                          />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {pessoas.data?.map((pessoa) => (
                          <SelectItem
                            key={pessoa.id}
                            value={String(pessoa.id)}
                          >
                            {pessoa.nome}
                            {pessoa.id === usuario?.id && " (você)"}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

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
                        placeholder="escreva aqui..."
                        className="pauta min-h-[9rem] px-1 font-hand text-[1.4rem] text-tinta"
                        {...field}
                      />
                    </FormControl>
                    <div className="flex items-baseline justify-between gap-3">
                      <FormMessage />
                      <span className="ml-auto text-[0.7rem] text-tinta/40 tabular-nums">
                        {texto.length}/{TAMANHO_MAXIMO}
                      </span>
                    </div>
                  </FormItem>
                )}
              />

              <div className="flex justify-end gap-2">
                <DialogClose asChild>
                  <Button type="button" variant="ghost">
                    Cancelar
                  </Button>
                </DialogClose>
                <Button type="submit" disabled={criarRecado.isPending}>
                  {criarRecado.isPending ? "Pendurando..." : "Deixar recado"}
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
