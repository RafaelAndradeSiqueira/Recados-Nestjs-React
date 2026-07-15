import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { pessoasRepository } from "@/api/pessoas.repository";
import type {
  AtualizarPessoaPayload,
  CriarPessoaPayload,
} from "@/types/pessoa";

export const chavesPessoas = {
  todas: ["pessoas"] as const,
  porId: (id: number) => ["pessoas", id] as const,
};

export function usePessoas() {
  return useQuery({
    queryKey: chavesPessoas.todas,
    queryFn: () => pessoasRepository.listar(),
  });
}

/** Passe null para deixar a busca desligada (ex.: nenhum dialog aberto). */
export function usePessoa(id: number | null) {
  return useQuery({
    queryKey: chavesPessoas.porId(id ?? -1),
    queryFn: () => pessoasRepository.buscarPorId(id as number),
    enabled: id !== null,
  });
}

export function useCriarPessoa() {
  return useMutation({
    mutationFn: (payload: CriarPessoaPayload) => pessoasRepository.criar(payload),
  });
}

export function useAtualizarPessoa() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, ...payload }: AtualizarPessoaPayload & { id: number }) =>
      pessoasRepository.atualizar(id, payload),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: chavesPessoas.todas }),
  });
}

export function useRemoverPessoa() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => pessoasRepository.remover(id),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: chavesPessoas.todas }),
  });
}
