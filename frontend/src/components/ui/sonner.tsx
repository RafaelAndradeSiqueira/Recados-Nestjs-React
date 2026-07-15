import { Toaster as Sonner } from "sonner";

/** Toasts com cara de papelzinho, no tema claro fixo do bloco. */
function Toaster() {
  return (
    <Sonner
      theme="light"
      position="bottom-right"
      toastOptions={{
        style: {
          background: "var(--nota)",
          color: "var(--tinta)",
          border: "1px solid color-mix(in srgb, var(--tinta) 15%, transparent)",
          borderRadius: "4px",
          boxShadow: "var(--sombra-papel-alta)",
          fontFamily: "var(--font-sans)",
        },
      }}
    />
  );
}

export { Toaster };
