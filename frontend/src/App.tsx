import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { RouterProvider } from "react-router-dom";
import { isAxiosError } from "axios";
import { AuthProvider } from "@/contexts/auth-context";
import { router } from "@/routes";
import { Toaster } from "@/components/ui/sonner";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      retry: (tentativas, erro) => {
        // erro 4xx não melhora repetindo (o 401 já passa pelo refresh no interceptor)
        if (isAxiosError(erro) && erro.response && erro.response.status < 500) {
          return false;
        }
        return tentativas < 2;
      },
    },
  },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <RouterProvider router={router} />
        <Toaster />
      </AuthProvider>
    </QueryClientProvider>
  );
}
