import type { TokenPair } from "@/types/auth";

const CHAVE = "recados.sessao";

export function obterTokens(): TokenPair | null {
  const bruto = localStorage.getItem(CHAVE);
  if (!bruto) return null;

  try {
    const tokens = JSON.parse(bruto) as TokenPair;
    return tokens.accessToken && tokens.refreshToken ? tokens : null;
  } catch {
    return null;
  }
}

export function salvarTokens(tokens: TokenPair) {
  localStorage.setItem(CHAVE, JSON.stringify(tokens));
}

export function limparTokens() {
  localStorage.removeItem(CHAVE);
}
