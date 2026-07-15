import * as React from "react";
import { cn } from "@/lib/utils";

/** Campo no estilo "linha para preencher" do formulário impresso. */
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "campo-pauta text-base md:text-sm disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
