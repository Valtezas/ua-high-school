import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, Flag, Megaphone, PartyPopper, Trophy } from "lucide-react";

import { Foto } from "@/components/site/Foto";
import { PageHero } from "@/components/site/PageHero";
import { Provisorio } from "@/components/site/Provisorio";
import { Reveal } from "@/components/site/Reveal";
import { TituloSecao } from "@/components/site/TituloSecao";
import { imagens } from "@/content/imagens";
import { meses, tiposDeEvento } from "@/content/paginas";
import { cabecalho } from "@/content/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/eventos")({
  head: () =>
    cabecalho(
      "Eventos e calendário — U.A. High School",
      "A programação da U.A. High School: calendário escolar, festivais, competições, cerimônias e os próximos eventos.",
    ),
  component: Eventos,
});

const iconesTipo = [PartyPopper, Trophy, Flag, Megaphone];
const coresTipo = [
  "bg-sakura",
  "bg-gold",
  "bg-sky",
  "bg-card",
];

const proximos = [
  {
    id: 1,
    tipo: "Festival",
    data: "17/04",
    titulo: "Show de Talentos",
    descricao: "Um evento de integração para os estudantes da U.A.",
  },
  {
    id: 2,
    tipo: "Competição",
    data: "A definir",
    titulo: "Torneio de Combate",
    descricao: "Uma competição entre estudantes para testar suas habilidades.",
  },
  {
    id: 3,
    tipo: "Cerimônia",
    data: "A definir",
    titulo: "Cerimônia da U.A.",
    descricao: "Uma ocasião especial no calendário institucional da academia.",
  },
];

const coresProximo = ["bg-red text-primary-foreground", "bg-primary text-primary-foreground", "bg-gold text-foreground"];

function Eventos() {
  return (
    <>
      <PageHero
        pagina="Eventos e calendário"
        etiqueta="Agenda da escola"
        titulo={
          <>
            O ano passa voando. <span className="text-gold">Marque na agenda.</span>
          </>
        }
        texto="Festivais, competições, cerimônias e dias especiais: aqui fica tudo o que tira a escola da rotina ao longo do ano letivo."
        tom="vermelho"
        kanji="祭"
        imagem={imagens.estadio}
        legenda="o estádio em dia de festa"
      />

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <TituloSecao etiqueta="Próximos eventos" cor="vermelho" texto="As atividades já programadas aparecem aqui, em ordem de data.">
            Vem aí.
          </TituloSecao>
          
<ul className="mt-12 grid gap-6 lg:grid-cols-3">
  {proximos.map((evento, i) => (
    <li key={evento.id}>
      <Reveal
        delay={i * 100}
        className="grid h-full grid-cols-[auto_minmax(0,1fr)] overflow-hidden rounded-lg border-2 border-foreground bg-card shadow-papel"
      >
        <div
          className={cn(
            "flex w-24 flex-col items-center justify-center border-r-2 border-dashed border-foreground p-4 text-center",
            coresProximo[i] ?? "bg-gold",
          )}
        >
          <CalendarDays className="h-7 w-7" aria-hidden="true" />

          <span className="mt-2 text-xs font-bold leading-snug">
            {evento.data}
          </span>
        </div>

        <div className="p-6">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-red">
            {evento.tipo}
          </p>

          <h3 className="mt-2 text-2xl">
            {evento.titulo}
          </h3>

          <p className="mt-3 text-sm text-muted-foreground">
            {evento.descricao}
          </p>
        </div>
      </Reveal>
    </li>
  ))}
</ul>

        </div>
      </section>

      <section className="caderno border-y-2 border-foreground bg-secondary py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <TituloSecao
            etiqueta="Calendário escolar"
            cor="azul"
            texto="Calendário do nosso dia a dia!"
          >
            O ano letivo, <span className="marca-texto">mês a mês</span>.
          </TituloSecao>
          <ol className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {meses.map(([mes, jp], i) => (
              <li key={mes}>
                <Reveal
                  delay={(i % 4) * 60}
                  className="h-full overflow-hidden rounded-lg border-2 border-foreground bg-card"
                >
                  <div
                    className={cn(
                      "flex items-baseline justify-between gap-2 border-b-2 border-foreground px-4 py-2",
                      i === 0 ? "bg-sakura" : "bg-gold",
                    )}
                  >
                    <h3 className="text-xl">{mes}</h3>
                    <span lang="ja" aria-hidden="true" className="text-sm font-bold">
                      {jp}
                    </span>
                  </div>
                  <div className="space-y-2 p-4">
                    {i === 0 && <p className="text-sm font-bold">Show de Talentos</p>}
                    {i === meses.length - 1 && <p className="text-sm font-bold">Fim do ano letivo</p>}
                    <p className="text-sm text-muted-foreground">Em breve</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <TituloSecao etiqueta="O que acontece por aqui">
            Quatro jeitos de sair da rotina.
          </TituloSecao>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2">
            {tiposDeEvento.map((t, i) => {
              const Icone = iconesTipo[i] ?? Flag;
              return (
                <li key={t.titulo}>
                  <Reveal
                    delay={(i % 2) * 100}
                    className={cn(
                      "grid h-full grid-cols-[auto_minmax(0,1fr)] gap-5 rounded-lg border-2 border-foreground p-7",
                      coresTipo[i] ?? "bg-card",
                    )}
                  >
                    <span className="flex size-14 items-center justify-center rounded-full bg-foreground text-background">
                      <Icone className="h-7 w-7" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-2xl">{t.titulo}</h3>
                      <p className="mt-2 leading-relaxed">{t.texto}</p>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="bg-navy-deep py-20 text-primary-foreground sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
          <Reveal className="overflow-hidden rounded-lg border-2 border-primary-foreground/40">
            <Foto imagem={imagens.auditorio} className="aspect-[16/10]" />
          </Reveal>
          <Reveal delay={120}>
            <p className="font-hand text-3xl leading-none text-gold">cadeiras prontas, cortina fechada</p>
            <h2 className="mt-3 text-4xl sm:text-5xl">Toda grande história começa com uma cerimônia.</h2>
            <p className="mt-5 leading-relaxed text-primary-foreground/85 sm:text-lg">
              É no auditório que a escola recebe quem chega e celebra as conquistas de quem fica.
            </p>
            <Link to="/noticias" className="group mt-8 inline-flex items-center gap-3 font-bold">
              <span className="border-b-2 border-gold pb-0.5">Veja a cobertura dos eventos</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
