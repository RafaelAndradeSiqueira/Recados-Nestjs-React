import { cn } from "@/lib/utils";

interface CarimboProps {
  lido: boolean;
  /** anima a "carimbada" — usar só depois de uma ação da pessoa */
  animado?: boolean;
}

/** O carimbo de borracha do bloco: vermelho enquanto não lido, azul depois. */
export function Carimbo({ lido, animado = false }: CarimboProps) {
  return (
    <span
      // remonta ao alternar para a animação recomeçar do zero
      key={String(lido)}
      className={cn("carimbo", lido && "text-caneta", animado && "carimbo-anim")}
    >
      {lido ? "lido ✓" : "não lido"}
    </span>
  );
}
