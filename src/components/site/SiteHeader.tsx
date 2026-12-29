import { Link, useLocation } from "@tanstack/react-router";
import { Home, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { navegacao, navEstudante } from "@/content/site";
import { cn } from "@/lib/utils";

import { Emblem } from "./Emblem";

export function SiteHeader() {
  const [aberto, setAberto] = useState(false);
  const [rolado, setRolado] = useState(false);
  const pathname = useLocation({ select: (l) => l.pathname });
  const naInicial = pathname === "/";

  useEffect(() => {
    const onScroll = () => setRolado(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setAberto(false), [pathname]);

  useEffect(() => {
    const fechar = (e: KeyboardEvent) => e.key === "Escape" && setAberto(false);
    window.addEventListener("keydown", fechar);
    return () => window.removeEventListener("keydown", fechar);
  }, []);

  // Só a página inicial tem o banner escuro por trás do cabeçalho transparente.
  const solido = !naInicial || rolado || aberto;

  return (
    <header
      data-solido={solido}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        solido
          ? "bg-background text-foreground shadow-sm"
          : "bg-transparent text-primary-foreground",
      )}
    >
      <div className="faixa-escola h-1.5" aria-hidden="true" />

      <div
        className={cn(
          "hidden border-b text-xs font-bold md:block",
          solido ? "border-border bg-secondary" : "border-primary-foreground/25",
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center gap-6 px-8 py-1.5">
          <p aria-hidden="true" className="mr-auto font-hand text-lg leading-none">
            Plus Ultra! ✦ <span lang="ja">更に向こうへ</span>
          </p>
          <nav aria-label="Para estudantes">
            <ul className="flex items-center gap-6">
              {navEstudante.map((item) => (
                <li key={item.destino}>
                  <Link
                    to={item.destino}
                    className="underline-offset-4 hover:underline data-[status=active]:underline"
                  >
                    {item.rotulo}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-3 sm:gap-6 sm:px-8">
        <Link to="/" className="flex min-w-0 items-center gap-3" aria-label="U.A. High School página inicial">
          <Emblem className={cn("h-7 shrink-0 sm:h-9", solido && "text-primary")} />
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-display text-base font-bold sm:text-lg">U.A. High School</span>
            <span lang="ja" className="block truncate text-[0.7rem] tracking-[0.15em] opacity-70 sm:tracking-[0.3em]">
              雄英高等学校
            </span>
          </span>
        </Link>

        <nav aria-label="Navegação principal" className="hidden xl:block">
          <ul className="flex items-center gap-5 text-sm font-bold xl:gap-6">
            {navegacao.map((item) => (
              <li key={item.destino}>
                <Link
                  to={item.destino}
                  className="relative whitespace-nowrap py-2 after:absolute after:inset-x-0 after:bottom-0 after:h-1 after:origin-left after:scale-x-0 after:rounded-full after:bg-gold after:transition-transform after:duration-300 hover:after:scale-x-100 data-[status=active]:after:scale-x-100"
                >
                  {item.rotulo}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link
          to="/admissoes"
          aria-label="Quero estudar na U.A."
          className="ml-auto shrink-0 rounded-full bg-gold px-3 py-2 text-xs font-bold text-foreground transition-transform hover:-translate-y-0.5 sm:px-5 sm:py-2.5 sm:text-sm xl:ml-0"
        >
          <span className="sm:hidden">Admissão</span>
          <span className="hidden sm:inline">Quero estudar na U.A.</span>
        </Link>

        <button
          type="button"
          className="shrink-0 p-2 xl:hidden"
          aria-expanded={aberto}
          aria-controls="menu-movel"
          aria-label={aberto ? "Fechar menu" : "Abrir menu"}
          onClick={() => setAberto((v) => !v)}
        >
          {aberto ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {aberto && (
        <nav
          id="menu-movel"
          aria-label="Navegação principal"
          className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-border bg-background xl:hidden"
        >
          <div className="mx-auto max-w-7xl px-5 py-4 sm:px-8">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full border-2 border-foreground bg-gold px-5 py-2.5 text-sm font-bold"
            >
              <Home className="h-4 w-4" />
              Página inicial
            </Link>
            <Link to="/admissoes" className="ml-2 inline-flex rounded-full bg-primary px-5 py-3 text-sm font-bold text-primary-foreground">
              Quero estudar na U.A.
            </Link>
            <ul className="mt-3 grid sm:grid-cols-2 sm:gap-x-8">
              {navegacao.map((item) => (
                <li key={item.destino} className="border-b border-border">
                  <Link
                    to={item.destino}
                    className="block py-3.5 font-display text-lg font-semibold data-[status=active]:text-primary"
                  >
                    {item.rotulo}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-5 font-hand text-2xl leading-none text-red">para estudantes</p>
            <ul className="mt-1 grid sm:grid-cols-2 sm:gap-x-8">
              {navEstudante.map((item) => (
                <li key={item.destino} className="border-b border-border last:border-0">
                  <Link
                    to={item.destino}
                    className="block py-3.5 font-display text-lg font-semibold data-[status=active]:text-primary"
                  >
                    {item.rotulo}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      )}
    </header>
  );
}
