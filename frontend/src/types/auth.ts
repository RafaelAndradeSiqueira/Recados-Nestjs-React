export interface LoginPayload {
  email: string;
  password: string;
}

export interface TokenPair {
  accessToken: string;
  refreshToken: string;
}

/** Claims do accessToken emitido pelo backend. */
export interface TokenClaims {
  sub: number;
  email: string;
  iat: number;
  exp: number;
}

/** Quem está com o bloco na mão agora. */
export interface SessaoUsuario {
  id: number;
  email: string;
}
