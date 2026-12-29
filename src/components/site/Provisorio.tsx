import { Clock } from "lucide-react";

import { cn } from "@/lib/utils";

/** Marca um trecho que aguarda o conteúdo oficial. */
export function Provisorio({ children, className }: { children?: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 align-middle text-sm font-medium text-muted-foreground",
        className,
      )}
    >
      <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />
      {children ?? "Em breve"}
    </span>
  );
}
