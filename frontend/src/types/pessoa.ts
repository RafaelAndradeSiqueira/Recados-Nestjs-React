export interface Pessoa {
  id: number;
  nome: string;
  email: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CriarPessoaPayload {
  nome: string;
  email: string;
  password: string;
}

/** O backend só aceita/aplica nome e senha na atualização. */
export interface AtualizarPessoaPayload {
  nome: string;
  password?: string;
}
