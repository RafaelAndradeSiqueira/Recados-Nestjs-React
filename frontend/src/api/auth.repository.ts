import { http } from "./http";
import type { LoginPayload, TokenPair } from "@/types/auth";

export const authRepository = {
  async login(payload: LoginPayload): Promise<TokenPair> {
    const { data } = await http.post<TokenPair>("/auth/login", payload);
    return data;
  },

  async renovar(refreshToken: string): Promise<TokenPair> {
    const { data } = await http.post<TokenPair>("/auth/refresh-token", {
      refreshToken,
    });
    return data;
  },
};
