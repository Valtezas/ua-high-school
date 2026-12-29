import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Adesivo em estrela, só decorativo. */
export function Adesivo({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "estrela flex size-28 rotate-12 items-center justify-center bg-red p-4 text-center font-display text-sm font-extrabold leading-tight text-primary-foreground",
        className,
      )}
    >
      {children}
    </span>
  );
}
