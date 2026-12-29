import { Link, useLocation } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import { paginas } from "@/content/site";

/** Rodapé das páginas internas: volta à página inicial e sugere as próximas páginas. */
export function Explorar() {
  const pathname = useLocation({ select: (l) => l.pathname });
  if (pathname === "/") return null;

  const atual = paginas.findIndex((p) => pathname.startsWith(p.destino));
  const proximas = [1, 2, 3].flatMap((passo) => {
    const p = paginas[(atual + passo + paginas.length) % paginas.length];
    return p ? [p] : [];
  });

  return (
    <section
      aria-label="Continue explorando"
      className="caderno border-t-2 border-foreground bg-secondary py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-hand text-3xl leading-none text-red">e agora, para onde?</p>
            <h2 className="mt-2 text-3xl sm:text-4xl">Continue o passeio pela U.A.</h2>
          </div>
          <Link
            to="/"
            className="group inline-flex items-center gap-3 rounded-full border-2 border-foreground bg-gold px-6 py-3 text-sm font-bold text-foreground shadow-pop transition-transform hover:-translate-y-0.5"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Voltar à página inicial
          </Link>
        </div>
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {proximas.map((p) => (
            <li key={p.destino}>
              <Link
                to={p.destino}
                className="group grid h-full grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-lg border-2 border-foreground bg-card p-5 transition-transform hover:-translate-y-1"
              >
                <span className="min-w-0">
                  <span className="block font-display text-xl font-bold">{p.rotulo}</span>
                  <span className="block text-sm text-muted-foreground">{p.resumo}</span>
                </span>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
