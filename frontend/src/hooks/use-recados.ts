import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { recadosRepository } from "@/api/recados.repository";
import type {
  AtualizarRecadoPayload,
  CriarRecadoPayload,
  PaginacaoParams,
  Recado,
} from "@/types/recado";

export const chavesRecados = {
  todas: ["recados"] as const,
  paginas: ["recados", "pagina"] as const,
  pagina: (params: PaginacaoParams) => ["recados", "pagina", params] as const,
  porId: (id: number) => ["recados", "detalhe", id] as const,
};

export function useRecados(params: PaginacaoParams) {
  return useQuery({
    queryKey: chavesRecados.pagina(params),
    queryFn: () => recadosRepository.listar(params),
    // segura a página anterior na tela enquanto a próxima chega
    placeholderData: keepPreviousData,
  });
}

export function useRecado(id: number) {
  return useQuery({
    queryKey: chavesRecados.porId(id),
    queryFn: () => recadosRepository.buscarPorId(id),
    enabled: Number.isFinite(id),
  });
}

export function useCriarRecado() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CriarRecadoPayload) => recadosRepository.criar(payload),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: chavesRecados.paginas }),
  });
}

export function useAtualizarRecado() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      ...payload
    }: AtualizarRecadoPayload & { id: number }) =>
      recadosRepository.atualizar(id, payload),
    onSuccess: (recado: Recado) => {
      queryClient.setQueryData(chavesRecados.porId(recado.id), recado);
      void queryClient.invalidateQueries({ queryKey: chavesRecados.paginas });
    },
  });
}

export function useExcluirRecado() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => recadosRepository.excluir(id),
    onSuccess: (_recado, id) => {
      queryClient.removeQueries({ queryKey: chavesRecados.porId(id) });
      void queryClient.invalidateQueries({ queryKey: chavesRecados.paginas });
    },
  });
}
