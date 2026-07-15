/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** URL base da API; sem ela, tudo sai por /api via proxy do Vite. */
  readonly VITE_API_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
