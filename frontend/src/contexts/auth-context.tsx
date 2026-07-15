import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { authRepository } from "@/api/auth.repository";
import { EVENTO_SESSAO_EXPIRADA } from "@/api/http";
import { decodificarPayload } from "@/lib/jwt";
import { limparTokens, obterTokens, salvarTokens } from "@/lib/token-storage";
import type { LoginPayload, SessaoUsuario, TokenClaims } from "@/types/auth";

function usuarioDosTokens(): SessaoUsuario | null {
  const tokens = obterTokens();
  if (!tokens) return null;

  const claims = decodificarPayload<TokenClaims>(tokens.accessToken);
  if (!claims?.sub) return null;

  return { id: claims.sub, email: claims.email };
}

interface AuthContextValue {
  usuario: SessaoUsuario | null;
  entrar: (payload: LoginPayload) => Promise<void>;
  sair: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<SessaoUsuario | null>(usuarioDosTokens);
  const queryClient = useQueryClient();

  const entrar = useCallback(async (payload: LoginPayload) => {
    const tokens = await authRepository.login(payload);
    salvarTokens(tokens);
    setUsuario(usuarioDosTokens());
  }, []);

  const sair = useCallback(() => {
    limparTokens();
    setUsuario(null);
    queryClient.clear();
  }, [queryClient]);

  // o interceptor avisa quando nem o refresh token salvou a sessão
  useEffect(() => {
    const aoExpirar = () => {
      setUsuario(null);
      queryClient.clear();
      toast("Sua sessão expirou. Entre de novo para continuar.");
    };

    window.addEventListener(EVENTO_SESSAO_EXPIRADA, aoExpirar);
    return () => window.removeEventListener(EVENTO_SESSAO_EXPIRADA, aoExpirar);
  }, [queryClient]);

  const value = useMemo(
    () => ({ usuario, entrar, sair }),
    [usuario, entrar, sair],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const contexto = useContext(AuthContext);
  if (!contexto) {
    throw new Error("useAuth precisa estar dentro de <AuthProvider>.");
  }
  return contexto;
}
