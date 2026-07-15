import { http } from "./http";
import type {
  AtualizarPessoaPayload,
  CriarPessoaPayload,
  Pessoa,
} from "@/types/pessoa";

export const pessoasRepository = {
  /** Rota pública — é o cadastro. */
  async criar(payload: CriarPessoaPayload): Promise<Pessoa> {
    const { data } = await http.post<Pessoa>("/pessoas", payload);
    return data;
  },

  async listar(): Promise<Pessoa[]> {
    const { data } = await http.get<Pessoa[]>("/pessoas");
    return data;
  },

  async buscarPorId(id: number): Promise<Pessoa> {
    const { data } = await http.get<Pessoa>(`/pessoas/${id}`);
    return data;
  },

  /** O backend só permite atualizar a própria ficha. */
  async atualizar(id: number, payload: AtualizarPessoaPayload): Promise<Pessoa> {
    const body: AtualizarPessoaPayload = { nome: payload.nome };
    if (payload.password) body.password = payload.password;

    const { data } = await http.put<Pessoa>(`/pessoas/${id}`, body);
    return data;
  },

  /** Idem: só a própria conta. Leva junto os recados enviados e recebidos. */
  async remover(id: number): Promise<string> {
    const { data } = await http.delete<string>(`/pessoas/${id}`);
    return data;
  },
};
