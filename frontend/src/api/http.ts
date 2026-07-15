import axios, { type AxiosError, type InternalAxiosRequestConfig } from "axios";
import { limparTokens, obterTokens, salvarTokens } from "@/lib/token-storage";
import type { TokenPair } from "@/types/auth";

/**
 * Em desenvolvimento tudo passa por /api e o proxy do Vite encaminha
 * para o NestJS (que não habilita CORS). Em produção dá para apontar
 * direto com VITE_API_URL.
 */
export const API_URL: string = import.meta.env.VITE_API_URL ?? "/api";

/** Disparado quando o refresh token também venceu — a sessão acabou de verdade. */
export const EVENTO_SESSAO_EXPIRADA = "recados:sessao-expirada";

export const http = axios.create({ baseURL: API_URL });

http.interceptors.request.use((config) => {
  const tokens = obterTokens();
  if (tokens && !config.headers.Authorization) {
    config.headers.Authorization = `Bearer ${tokens.accessToken}`;
  }
  return config;
});

type ConfigComRetry = InternalAxiosRequestConfig & { jaRetentada?: boolean };

/** Uma única renovação em andamento por vez; requisições simultâneas esperam a mesma. */
let renovacaoEmAndamento: Promise<TokenPair> | null = null;

async function renovarTokens(): Promise<TokenPair> {
  const tokens = obterTokens();
  if (!tokens) throw new Error("Sem sessão para renovar.");

  // axios puro, fora dos interceptors, para o refresh não disparar outro refresh
  const { data } = await axios.post<TokenPair>(
    `${API_URL}/auth/refresh-token`,
    { refreshToken: tokens.refreshToken },
  );

  salvarTokens(data);
  return data;
}

http.interceptors.response.use(undefined, async (erro: AxiosError) => {
  const original = erro.config as ConfigComRetry | undefined;
  const ehRotaDeAuth = original?.url?.startsWith("/auth") ?? false;

  const devePassarDireto =
    erro.response?.status !== 401 ||
    !original ||
    original.jaRetentada ||
    ehRotaDeAuth ||
    !obterTokens();

  if (devePassarDireto) throw erro;

  original.jaRetentada = true;

  try {
    renovacaoEmAndamento ??= renovarTokens().finally(() => {
      renovacaoEmAndamento = null;
    });
    const { accessToken } = await renovacaoEmAndamento;

    original.headers.Authorization = `Bearer ${accessToken}`;
    return http(original);
  } catch {
    limparTokens();
    window.dispatchEvent(new Event(EVENTO_SESSAO_EXPIRADA));
    throw erro;
  }
});
