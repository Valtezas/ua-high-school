import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { PageHero } from "@/components/site/PageHero";
import { Provisorio } from "@/components/site/Provisorio";
import { Reveal } from "@/components/site/Reveal";
import { TituloSecao } from "@/components/site/TituloSecao";
import { imagens } from "@/content/imagens";
import { dicasDeProva, informacoesAdmissao } from "@/content/paginas";
import { cabecalho } from "@/content/seo";
import { etapas } from "@/content/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admissoes")({
  head: () =>
    cabecalho(
      "Admissões — U.A. High School",
      "Como entrar na U.A. High School: as etapas do processo seletivo, as informações para candidatos e dicas para o dia da prova.",
    ),
  component: Admissoes,
});

const coresDica = ["bg-gold -rotate-1", "bg-card rotate-1", "bg-sky -rotate-1", "bg-card rotate-2"];

function Admissoes() {
  return (
    <>
      <PageHero
        pagina="Admissões"
        etiqueta="Processo seletivo"
        titulo={
          <>
            O seu primeiro desafio começa no <span className="rabisco">portão</span>.
          </>
        }
        texto="Entrar na U.A. exige estudo, preparo e coragem. Veja como funciona o processo seletivo e comece a se preparar."
        tom="sakura"
        kanji="門"
        imagem={imagens.entrada}
        legenda="o caminho até a entrada"
      />

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <TituloSecao etiqueta="As etapas" cor="vermelho">
            Três portas até a <span className="marca-texto">matrícula</span>.
          </TituloSecao>
          <ol className="mt-14 grid gap-8 md:grid-cols-3">
            {etapas.map((e, i) => (
              <li key={e.titulo}>
                <Reveal delay={i * 120} className="h-full">
                  <div className="flex h-full flex-col items-center rounded-t-[10rem] border-2 border-foreground bg-red px-7 pb-9 pt-16 text-center text-primary-foreground shadow-papel">
                    <p className="font-display text-7xl font-extrabold leading-none text-gold">{i + 1}</p>
                    <h3 className="mt-5 text-2xl sm:text-3xl">{e.titulo}</h3>
                    <p className="mt-3 leading-relaxed">{e.texto}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-y-2 border-foreground bg-secondary py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <TituloSecao
            etiqueta="Para candidatos"
            cor="azul"
            texto="As informações oficiais de cada processo seletivo são publicadas aqui."
          >
            O que você precisa saber.
          </TituloSecao>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {informacoesAdmissao.map((info, i) => (
              <li key={info}>
                <Reveal delay={i * 90} className="h-full rounded-lg border-2 border-foreground bg-card p-6">
                  <h3 className="text-xl">{info}</h3>
                  <p className="mt-4">
                    <Provisorio>Aguarde o edital</Provisorio>
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="caderno py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <p className="font-hand text-3xl leading-none text-red">de quem já passou por isso</p>
            <h2 className="mt-2 text-4xl sm:text-5xl">Dicas para o dia da prova</h2>
          </Reveal>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {dicasDeProva.map((d, i) => (
              <li key={d}>
                <Reveal
                  delay={i * 90}
                  className={cn(
                    "h-full border-2 border-foreground p-6 font-hand text-2xl leading-snug shadow-papel",
                    coresDica[i] ?? "bg-card",
                  )}
                >
                  {d}
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-primary py-20 text-primary-foreground">
        <Reveal className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <h2 className="text-4xl sm:text-5xl">Ficou com alguma dúvida?</h2>
          <p className="mt-4 text-primary-foreground/85 sm:text-lg">
            Antes de se inscrever, conheça os cursos ou fale com a secretaria.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/contato"
              className="group inline-flex items-center gap-3 rounded-full bg-gold px-7 py-4 text-sm font-bold text-foreground transition-transform hover:-translate-y-0.5"
            >
              Fale com a escola
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/cursos"
              className="inline-flex items-center rounded-full border-2 border-primary-foreground/70 px-7 py-4 text-sm font-bold transition-colors hover:bg-primary-foreground hover:text-foreground"
            >
              Ver os cursos
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
