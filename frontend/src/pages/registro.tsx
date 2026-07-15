import { Link, Navigate, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { useAuth } from "@/contexts/auth-context";
import { useCriarPessoa } from "@/hooks/use-pessoas";
import { mensagemDeErro } from "@/lib/api-error";
import { useTitulo } from "@/lib/use-titulo";
import { Button } from "@/components/ui/button";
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

// os mínimos vêm das validações do backend
const schema = z.object({
  nome: z.string().trim().min(6, "O fichário pede um nome com 6+ caracteres."),
  email: z.email("Isso não parece um email."),
  password: z.string().min(6, "A senha precisa de pelo menos 6 caracteres."),
});

type ValoresDoForm = z.infer<typeof schema>;

export default function RegistroPage() {
  useTitulo("Criar ficha");
  const { usuario, entrar } = useAuth();
  const navigate = useNavigate();
  const criarPessoa = useCriarPessoa();

  const form = useForm<ValoresDoForm>({
    resolver: zodResolver(schema),
    defaultValues: { nome: "", email: "", password: "" },
  });

  if (usuario) return <Navigate to="/mural" replace />;

  async function aoEnviar(valores: ValoresDoForm) {
    try {
      await criarPessoa.mutateAsync({ ...valores, nome: valores.nome.trim() });
    } catch (erro) {
      toast.error(mensagemDeErro(erro, "Não deu para criar a ficha."));
      return;
    }

    try {
      await entrar({ email: valores.email, password: valores.password });
      toast.success(`Bem-vindo(a) ao bloco, ${valores.nome.trim()}!`);
      navigate("/mural", { replace: true });
    } catch {
      // ficha criada, mas o login automático falhou — segue pelo caminho normal
      toast("Ficha criada! Agora é só entrar.");
      navigate("/login", { replace: true });
    }
  }

  return (
    <div className="grid min-h-dvh place-items-center px-4 py-10">
      <main className="w-full max-w-sm">
        <div className="slip overflow-hidden">
          <div className="faixa-carimbo">ficha nova</div>

          <div className="p-6 sm:p-7">
            <h1 className="text-xl font-black tracking-tight">
              Criar sua ficha
            </h1>
            <p className="mt-1 font-hand text-xl leading-snug text-tinta/70">
              toda ficha nova ganha lugar no fichário.
            </p>

            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(aoEnviar)}
                className="mt-6 grid gap-5"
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
                          placeholder="assine aqui"
                          className="font-hand text-xl placeholder:text-lg md:text-xl"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          autoComplete="email"
                          placeholder="voce@exemplo.com"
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
                      <FormLabel>Senha</FormLabel>
                      <FormControl>
                        <Input
                          type="password"
                          autoComplete="new-password"
                          placeholder="••••••"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>
                        Pelo menos 6 caracteres.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  className="mt-1 w-full"
                  disabled={form.formState.isSubmitting}
                >
                  {form.formState.isSubmitting
                    ? "Arquivando ficha..."
                    : "Entrar para o bloco"}
                </Button>
              </form>
            </Form>

            <p className="mt-6 border-t border-tinta/10 pt-4 text-center text-sm text-tinta/70">
              Já tem ficha por aqui?{" "}
              <Link
                to="/login"
                className="font-semibold text-caneta underline-offset-4 hover:underline"
              >
                Entrar
              </Link>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
