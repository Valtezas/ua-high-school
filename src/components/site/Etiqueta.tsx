import { cn } from "@/lib/utils";

const cores = {
  amarelo: "bg-gold text-foreground",
  azul: "bg-primary text-primary-foreground",
  vermelho: "bg-red text-primary-foreground",
  escuro: "bg-foreground text-background",
  branco: "bg-card text-foreground",
} as const;

export type CorEtiqueta = keyof typeof cores;

/** Etiqueta levemente torta, como as de caderno. */
export function Etiqueta({
  children,
  cor = "amarelo",
  className,
}: {
  children: string;
  cor?: CorEtiqueta;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "inline-block -rotate-1 rounded-md px-3 py-1 text-xs font-bold uppercase tracking-[0.14em]",
        cores[cor],
        className,
      )}
    >
      {children}
    </p>
  );
}
