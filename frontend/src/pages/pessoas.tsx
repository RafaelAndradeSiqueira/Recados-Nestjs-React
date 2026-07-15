import { useState } from "react";
import { MoreHorizontalIcon, PencilLineIcon, Trash2Icon } from "lucide-react";
import { useAuth } from "@/contexts/auth-context";
import { usePessoas } from "@/hooks/use-pessoas";
import { mensagemDeErro } from "@/lib/api-error";
import { dataCurta } from "@/lib/datas";
import { useTitulo } from "@/lib/use-titulo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { EditarPessoaDialog } from "@/components/pessoas/editar-pessoa-dialog";
import { ExcluirContaDialog } from "@/components/pessoas/excluir-conta-dialog";
import { PessoaFichaDialog } from "@/components/pessoas/pessoa-ficha-dialog";

export default function PessoasPage() {
  useTitulo("Fichário");
  const { usuario } = useAuth();
  const pessoas = usePessoas();

  const [fichaAberta, setFichaAberta] = useState<number | null>(null);
  const [editando, setEditando] = useState(false);
  const [excluindo, setExcluindo] = useState(false);

  const eu = pessoas.data?.find((pessoa) => pessoa.id === usuario?.id);
  // o backend devolve na ordem do banco; o fichário arquiva por número
  const fichas = pessoas.data
    ? [...pessoas.data].sort((a, b) => a.id - b.id)
    : undefined;

  return (
    <div>
      <div>
        <h1 className="text-2xl font-black tracking-[0.14em] uppercase">
          Fichário
        </h1>
        <p className="rotulo mt-1">
          {pessoas.data
            ? `${pessoas.data.length} ${pessoas.data.length === 1 ? "pessoa" : "pessoas"} no bloco`
            : "quem escreve e quem recebe"}
        </p>
      </div>

      <div className="mt-6">
        {pessoas.isPending && (
          <div className="slip p-5" aria-hidden="true">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-6 py-3">
                <Skeleton className="h-4 w-8" />
                <Skeleton className="h-4 w-40" />
                <Skeleton className="h-4 flex-1" />
                <Skeleton className="h-4 w-24" />
              </div>
            ))}
          </div>
        )}

        {pessoas.isError && (
          <div className="slip border-dashed p-8 text-center">
            <p className="font-hand text-2xl text-tinta/75">
              o fichário emperrou...
            </p>
            <p className="mt-2 text-sm text-tinta/60">
              {mensagemDeErro(pessoas.error)}
            </p>
            <Button
              variant="outline"
              className="mt-5"
              onClick={() => pessoas.refetch()}
            >
              Tentar de novo
            </Button>
          </div>
        )}

        {fichas && (
          <div className="slip px-2 py-1 sm:px-4">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="w-14">nº</TableHead>
                  <TableHead>nome</TableHead>
                  <TableHead className="hidden sm:table-cell">email</TableHead>
                  <TableHead className="hidden md:table-cell">
                    no bloco desde
                  </TableHead>
                  <TableHead className="w-12">
                    <span className="sr-only">ações</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {fichas.map((pessoa) => {
                  const souEu = pessoa.id === usuario?.id;

                  return (
                    <TableRow
                      key={pessoa.id}
                      className="cursor-pointer"
                      onClick={() => setFichaAberta(pessoa.id)}
                    >
                      <TableCell className="text-tinta/45 tabular-nums">
                        {pessoa.id}
                      </TableCell>
                      <TableCell>
                        <span className="flex items-center gap-2">
                          <span className="font-semibold">{pessoa.nome}</span>
                          {souEu && <Badge variant="caneta">você</Badge>}
                        </span>
                      </TableCell>
                      <TableCell className="hidden text-tinta/70 sm:table-cell">
                        {pessoa.email}
                      </TableCell>
                      <TableCell className="hidden text-tinta/70 md:table-cell">
                        {pessoa.createdAt ? dataCurta(pessoa.createdAt) : "—"}
                      </TableCell>
                      <TableCell
                        onClick={(evento) => evento.stopPropagation()}
                      >
                        {souEu && (
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button
                                variant="ghost"
                                size="icon"
                                aria-label="Ações da sua ficha"
                              >
                                <MoreHorizontalIcon />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem
                                onSelect={() => setEditando(true)}
                              >
                                <PencilLineIcon />
                                Editar ficha
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                variant="destructive"
                                onSelect={() => setExcluindo(true)}
                              >
                                <Trash2Icon />
                                Excluir conta
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        )}
      </div>

      <p className="rotulo mt-4 opacity-70">
        clique numa linha para abrir a ficha · cada pessoa só mexe na própria
      </p>

      <PessoaFichaDialog
        pessoaId={fichaAberta}
        onFechar={() => setFichaAberta(null)}
      />

      {eu && (
        <>
          <EditarPessoaDialog
            pessoa={eu}
            aberto={editando}
            onAbertoChange={setEditando}
          />
          <ExcluirContaDialog
            pessoaId={eu.id}
            aberto={excluindo}
            onAbertoChange={setExcluindo}
          />
        </>
      )}
    </div>
  );
}
