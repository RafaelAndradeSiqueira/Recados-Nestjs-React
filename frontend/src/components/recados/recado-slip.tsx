import { Link } from "react-router-dom";
import { Carimbo } from "@/components/recados/carimbo";
import { dataComHora } from "@/lib/datas";
import { cn } from "@/lib/utils";
import type { Recado } from "@/types/recado";

interface LinhaEnderecoProps {
  titulo: string;
  nome: string;
  destaque?: boolean;
}

function LinhaEndereco({ titulo, nome, destaque = false }: LinhaEnderecoProps) {
  return (
    <span className="flex min-w-0 items-baseline gap-2">
      <span className="rotulo shrink-0">{titulo}</span>
      <span
        className={cn(
          "truncate text-sm font-semibold",
          destaque && "text-caneta",
        )}
      >
        {nome}
      </span>
    </span>
  );
}

interface RecadoSlipProps {
  recado: Recado;
  meuId: number;
}

/** Uma fichinha do bloco, do jeito que fica pendurada no mural. */
export function RecadoSlip({ recado, meuId }: RecadoSlipProps) {
  const paraMim = recado.para?.id === meuId;
  const escreviEu = recado.de?.id === meuId;

  return (
    <Link
      to={`/recados/${recado.id}`}
      className="slip slip-interativo block p-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caneta sm:p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="grid min-w-0 flex-1 gap-x-8 gap-y-1 sm:grid-cols-2">
          <LinhaEndereco
            titulo="para"
            nome={paraMim ? "você" : (recado.para?.nome ?? "ficha rasgada")}
            destaque={paraMim}
          />
          <LinhaEndereco
            titulo="de"
            nome={escreviEu ? "você" : (recado.de?.nome ?? "ficha rasgada")}
            destaque={escreviEu}
          />
        </div>

        {paraMim && !recado.lido && <Carimbo lido={false} />}
        {paraMim && recado.lido && (
          <span className="rotulo shrink-0 text-caneta/80">lido ✓</span>
        )}
      </div>

      <p className="mt-3 line-clamp-2 font-hand text-[1.35rem] leading-[1.85rem] text-tinta/90">
        {recado.texto}
      </p>

      <div className="mt-3 flex items-baseline justify-between gap-3">
        <span className="text-[0.7rem] tracking-wide text-tinta/50">
          {dataComHora(recado.data)}
        </span>
        <span className="text-[0.7rem] font-semibold tracking-[0.12em] text-tinta/35 uppercase">
          nº {recado.id}
        </span>
      </div>
    </Link>
  );
}
