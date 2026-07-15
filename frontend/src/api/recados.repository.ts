import { http } from "./http";
import type {
  AtualizarRecadoPayload,
  CriarRecadoPayload,
  PaginacaoParams,
  Recado,
} from "@/types/recado";

export const recadosRepository = {
  async listar(params: PaginacaoParams = {}): Promise<Recado[]> {
    const { data } = await http.get<Recado[]>("/recados", { params });
    return data;
  },

  async buscarPorId(id: number): Promise<Recado> {
    const { data } = await http.get<Recado>(`/recados/${id}`);
    return data;
  },

  async criar(payload: CriarRecadoPayload): Promise<Recado> {
    const { data } = await http.post<Recado>("/recados", payload);
    return data;
  },

  /**
   * Só remetente ou destinatário podem mexer. O backend aplica apenas
   * texto e lido — por isso o payload não expõe mais nada.
   */
  async atualizar(id: number, payload: AtualizarRecadoPayload): Promise<Recado> {
    const { data } = await http.put<Recado>(`/recados/${id}`, payload);
    return data;
  },

  async excluir(id: number): Promise<Recado> {
    const { data } = await http.delete<Recado>(`/recados/${id}`);
    return data;
  },
};
