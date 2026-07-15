import { createBrowserRouter, Navigate } from "react-router-dom";
import { AppShell } from "@/components/layout/app-shell";
import { ProtectedRoute } from "@/routes/protected-route";
import LoginPage from "@/pages/login";
import MuralPage from "@/pages/mural";
import NaoEncontradoPage from "@/pages/nao-encontrado";
import PessoasPage from "@/pages/pessoas";
import RecadoDetalhePage from "@/pages/recado-detalhe";
import RegistroPage from "@/pages/registro";

export const router = createBrowserRouter([
  { path: "/login", element: <LoginPage /> },
  { path: "/registro", element: <RegistroPage /> },
  {
    element: (
      <ProtectedRoute>
        <AppShell />
      </ProtectedRoute>
    ),
    children: [
      { path: "/", element: <Navigate to="/mural" replace /> },
      { path: "/mural", element: <MuralPage /> },
      { path: "/recados/:id", element: <RecadoDetalhePage /> },
      { path: "/pessoas", element: <PessoasPage /> },
    ],
  },
  { path: "*", element: <NaoEncontradoPage /> },
]);
