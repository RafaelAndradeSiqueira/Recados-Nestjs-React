import { useEffect } from "react";

export function useTitulo(titulo: string) {
  useEffect(() => {
    const anterior = document.title;
    document.title = `${titulo} — Recados`;
    return () => {
      document.title = anterior;
    };
  }, [titulo]);
}
