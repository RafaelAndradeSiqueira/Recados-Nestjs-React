export interface PessoaResumo {
  id: number;
  nome: string;
}

export interface Recado {
  id: number;
  texto: string;
  lido: boolean;
  data: string;
  createdAt?: string;
  updatedAt?: string;
  /** podem vir nulos em recados antigos, de antes do vínculo obrigatório */
  de: PessoaResumo | null;
  para: PessoaResumo | null;
}

export interface CriarRecadoPayload {
  texto: string;
  /** id da pessoa que vai receber; o remetente sai do token. */
  para: number;
}

export interface AtualizarRecadoPayload {
  texto?: string;
  lido?: boolean;
}

export interface PaginacaoParams {
  /** entre 1 e 50 — regra do backend */
  limit?: number;
  offset?: number;
}
