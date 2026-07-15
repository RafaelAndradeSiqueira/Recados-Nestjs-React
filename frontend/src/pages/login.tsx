import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { useAuth } from "@/contexts/auth-context";
import { mensagemDeErro } from "@/lib/api-error";
import { useTitulo } from "@/lib/use-titulo";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

const schema = z.object({
  email: z.email("Isso não parece um email."),
  password: z.string().min(1, "Sem a senha o bloco não abre."),
});

type ValoresDoForm = z.infer<typeof schema>;

export default function LoginPage() {
  useTitulo("Entrar");
  const { usuario, entrar } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const form = useForm<ValoresDoForm>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", password: "" },
  });

  if (usuario) return <Navigate to="/mural" replace />;

  const destino =
    (location.state as { de?: { pathname?: string } } | null)?.de?.pathname ??
    "/mural";

  async function aoEnviar(valores: ValoresDoForm) {
    try {
      await entrar(valores);
      navigate(destino, { replace: true });
    } catch (erro) {
      toast.error(mensagemDeErro(erro, "Não deu para entrar."));
    }
  }

  return (
    <div className="grid min-h-dvh place-items-center px-4 py-10">
      <main className="w-full max-w-sm">
        <div className="slip overflow-hidden">
          <div className="faixa-carimbo">bloco de recados</div>

          <div className="p-6 sm:p-7">
            <h1 className="text-xl font-black tracking-tight">Entrar</h1>
            <p className="mt-1 font-hand text-xl leading-snug text-tinta/70">
              o mural sentiu sua falta.
            </p>

            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(aoEnviar)}
                className="mt-6 grid gap-5"
              >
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
                          autoComplete="current-password"
                          placeholder="••••••"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  className="mt-1 w-full"
                  disabled={form.formState.isSubmitting}
                >
                  {form.formState.isSubmitting ? "Abrindo o bloco..." : "Entrar"}
                </Button>
              </form>
            </Form>

            <p className="mt-6 border-t border-tinta/10 pt-4 text-center text-sm text-tinta/70">
              Primeira vez por aqui?{" "}
              <Link
                to="/registro"
                className="font-semibold text-caneta underline-offset-4 hover:underline"
              >
                Crie sua ficha
              </Link>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
