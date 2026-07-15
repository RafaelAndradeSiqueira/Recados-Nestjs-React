import { Link, NavLink, Outlet } from "react-router-dom";
import { ChevronDownIcon, LogOutIcon } from "lucide-react";
import { useAuth } from "@/contexts/auth-context";
import { usePessoa } from "@/hooks/use-pessoas";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const LINKS = [
  { para: "/mural", titulo: "Mural" },
  { para: "/pessoas", titulo: "Fichário" },
];

export function AppShell() {
  const { usuario, sair } = useAuth();
  const { data: eu } = usePessoa(usuario?.id ?? null);

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-40 border-b-2 border-tinta bg-nota/90 backdrop-blur-sm">
        <div className="mx-auto flex h-14 w-full max-w-[920px] items-center justify-between gap-4 px-4 sm:px-6">
          <Link
            to="/mural"
            className="leading-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-caneta"
          >
            <span className="block text-[0.95rem] font-black tracking-[0.24em]">
              RECADOS
            </span>
            <span className="rotulo mt-0.5 hidden text-[0.55rem] tracking-[0.32em] sm:block">
              bloco do escritório
            </span>
          </Link>

          <nav className="flex h-14 items-stretch gap-4 sm:gap-6">
            {LINKS.map((link) => (
              <NavLink
                key={link.para}
                to={link.para}
                className={({ isActive }) =>
                  cn(
                    "rotulo -mb-[2px] flex items-center border-b-2 px-0.5 transition-colors hover:text-tinta",
                    isActive
                      ? "border-caneta text-tinta"
                      : "border-transparent",
                  )
                }
              >
                {link.titulo}
              </NavLink>
            ))}
          </nav>

          <DropdownMenu>
            <DropdownMenuTrigger className="flex max-w-[40vw] cursor-pointer items-center gap-1.5 rounded-md px-2 py-1.5 text-sm font-semibold transition-colors hover:bg-tinta/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caneta sm:max-w-[220px]">
              <span className="truncate">
                {eu?.nome ?? usuario?.email ?? "..."}
              </span>
              <ChevronDownIcon className="size-3.5 shrink-0 text-tinta/50" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel className="normal-case tracking-normal">
                <span className="rotulo block">com o bloco na mão</span>
                <span className="mt-1 block max-w-[220px] truncate text-xs font-medium normal-case tracking-normal text-tinta/80">
                  {usuario?.email}
                </span>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onSelect={sair}>
                <LogOutIcon />
                Sair
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[920px] flex-1 px-4 py-8 sm:px-6">
        <Outlet />
      </main>

      <footer className="py-6 text-center">
        <p className="rotulo opacity-70">— anote antes que esqueça —</p>
      </footer>
    </div>
  );
}
