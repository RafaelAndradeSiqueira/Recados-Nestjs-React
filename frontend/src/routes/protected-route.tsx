import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/auth-context";

/** Sem sessão não se lê o mural: manda para o login e lembra de onde veio. */
export function ProtectedRoute({ children }: { children: ReactNode }) {
  const { usuario } = useAuth();
  const location = useLocation();

  if (!usuario) {
    return <Navigate to="/login" replace state={{ de: location }} />;
  }

  return <>{children}</>;
}
