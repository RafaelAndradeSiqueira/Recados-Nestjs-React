import { isAxiosError } from "axios";

/**
 * Extrai a mensagem de erro no formato do NestJS
 * ({ message: string | string[] }) para mostrar em toasts e formulários.
 */
export function mensagemDeErro(
  erro: unknown,
  fallback = "Algo deu errado. Tente de novo.",
): string {
  if (isAxiosError(erro)) {
    if (!erro.response) {
      return "Não deu para falar com o servidor. Confira se o backend está no ar.";
    }

    const { message } = (erro.response.data ?? {}) as {
      message?: string | string[];
    };

    if (Array.isArray(message) && message.length > 0) return message[0];
    if (typeof message === "string" && message.trim()) return message;
  }

  return fallback;
}
