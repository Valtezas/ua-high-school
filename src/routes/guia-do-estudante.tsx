import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Plus } from "lucide-react";

import { Adesivo } from "@/components/site/Adesivo";
import { Emblem } from "@/components/site/Emblem";
import { Foto } from "@/components/site/Foto";
import { PageHero } from "@/components/site/PageHero";
import { Polaroid } from "@/components/site/Polaroid";
import { Provisorio } from "@/components/site/Provisorio";
import { Reveal } from "@/components/site/Reveal";
import { TituloSecao } from "@/components/site/TituloSecao";
import { imagens } from "@/content/imagens";
import { conduta, orientacoes, perguntas, rotina, usoDoUniforme } from "@/content/paginas";
import { cabecalho } from "@/content/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/guia-do-estudante")({
  head: () =>
    cabecalho(
      "Guia do estudante — U.A. High School",
      "O manual de boas-vindas da U.A. High School: uniforme, código de conduta, rotina escolar, espaços da escola e perguntas frequentes.",
    ),
  component: Guia,
});

const capitulos = [
  ["boas-vindas", "Boas-vindas"],
  ["uniforme", "Uniforme"],
  ["conduta", "Código de conduta"],
  ["rotina", "Rotina escolar"],
  ["orientacoes", "Orientações gerais"],
  ["espacos", "Espaços da escola"],
  ["perguntas", "Perguntas frequentes"],
] as const;


const espacos = [
  { imagem: imagens.sala, nome: "Salas de aula", texto: "Onde a sua turma passa a maior parte do dia." },
  { imagem: imagens.biblioteca, nome: "Biblioteca", texto: "Para estudar, pesquisar ou só ler em paz." },
  { imagem: imagens.refeitorio, nome: "Refeitório", texto: "Ponto de encontro na hora do almoço." },
  { imagem: imagens.treino, nome: "Áreas de treino", texto: "Use sempre com a orientação de um professor." },
];

function Capitulo({ numero }: { numero: number }) {
  return (
    <p aria-hidden="true" className="font-hand text-3xl leading-none text-red">
      capítulo {numero}
    </p>
  );
}

function Guia() {
  return (
    <>
      <PageHero
        pagina="Guia do estudante"
        etiqueta="Manual de boas-vindas"
        titulo={
          <>
            Primeiro dia? <span className="marca-texto">Respira.</span> Está tudo aqui.
          </>
        }
        texto="Este guia foi feito para quem acabou de chegar: o que vestir, como funciona o dia, o que a escola espera de você e onde fica cada coisa."
        tom="papel"
        kanji="導"
      >
        <div className="relative mx-auto max-w-xs">
          <div className="rotate-3 rounded-md border-2 border-foreground bg-primary p-8 text-primary-foreground shadow-papel">
            <div aria-hidden="true" className="faixa-escola -mx-8 -mt-8 mb-8 h-3 rounded-t-sm" />
            <Emblem className="h-14" />
            <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground/70">
              U.A. High School
            </p>
            <p className="mt-2 font-display text-4xl font-extrabold leading-none">
              Guia do
              <br />
              Estudante
            </p>
            <p lang="ja" className="mt-4 tracking-[0.3em] text-primary-foreground/70">
              生徒手帳
            </p>
            <p className="mt-10 border-t border-primary-foreground/30 pt-4 font-hand text-2xl leading-none">
              este guia pertence a: ________
            </p>
          </div>
          <Adesivo className="absolute -right-6 -top-8 size-24 bg-gold text-foreground">
            leia
            <br />
            tudo!
          </Adesivo>
        </div>
      </PageHero>

      <nav aria-label="Capítulos do guia" className="border-b-2 border-foreground bg-card">
        <ol className="mx-auto flex max-w-7xl flex-wrap gap-x-6 gap-y-2 px-5 py-4 text-sm font-bold sm:px-8">
          {capitulos.map(([id, nome], i) => (
            <li key={id}>
              <a href={`#${id}`} className="underline-offset-4 hover:underline">
                <span className="text-red">{i + 1}.</span> {nome}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="boas-vindas" className="scroll-mt-32 py-20 sm:py-24">
        <Reveal className="mx-auto max-w-4xl px-5 sm:px-8">
          <Capitulo numero={1} />
          <h2 className="mt-2 text-4xl sm:text-5xl">Boas-vindas da direção</h2>
          <div className="caderno mt-10 rounded-lg border-2 border-foreground bg-card p-8 shadow-papel sm:p-12">
            <blockquote className="font-display text-2xl font-semibold leading-snug sm:text-3xl">
              “Ninguém chega aqui pronto. Você chega com vontade, e nós cuidamos do resto, um dia de
              aula de cada vez.”
            </blockquote>
            <p className="mt-8 text-sm font-bold">Direção da U.A. High School</p>
            <p className="mt-2">
              <Provisorio>Assinatura da direção em breve</Provisorio>
            </p>
          </div>
        </Reveal>
      </section>

      <section id="uniforme" className="scroll-mt-32 border-y-2 border-foreground bg-sky py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal className="mx-auto w-full max-w-sm">
            <Polaroid
              imagem={imagens.uniforme}
              proporcao="aspect-[3/4]"
              legenda="o uniforme da U.A."
              className="-rotate-2"
            />
          </Reveal>
          <Reveal delay={120}>
            <Capitulo numero={2} />
            <h2 className="mt-2 text-4xl sm:text-5xl">Uniforme escolar</h2>
            <p className="mt-6 leading-relaxed text-muted-foreground sm:text-lg">
              Blazer cinza-claro com detalhes verde-azulados, camisa branca e gravata vermelha. Vestir
              o uniforme é carregar o nome da escola: cuide bem dele.
            </p>
            <ul className="mt-8 space-y-3">
              {usoDoUniforme.map((regra, i) => (
                <li
                  key={regra}
                  className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-lg border-2 border-foreground bg-card p-4 font-medium"
                >
                  <span className="flex size-9 items-center justify-center rounded-full bg-gold font-display font-extrabold">
                    {i + 1}
                  </span>
                  {regra}
                </li>
              ))}
            </ul>
            <p className="mt-6">
              <Provisorio>Regras oficiais de uso em breve</Provisorio>
            </p>
          </Reveal>
        </div>
      </section>

      <section id="conduta" className="scroll-mt-32 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <Capitulo numero={3} />
          </Reveal>
          <TituloSecao
            etiqueta="Código de conduta"
            cor="azul"
            className="mt-3"
            texto="Não é uma lista de proibições. É o combinado que faz a escola funcionar para todo mundo."
          >
            O que a U.A. espera de você.
          </TituloSecao>
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {conduta.map((c, i) => (
              <li key={c.titulo}>
                <Reveal delay={(i % 3) * 90} className="h-full rounded-lg border-2 border-foreground bg-card p-6">
                  <p className="font-display text-4xl font-extrabold text-primary/30">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-3 text-2xl">{c.titulo}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{c.texto}</p>
                </Reveal>
              </li>
            ))}
          </ol>
          <p className="mt-8">
            <Provisorio>Texto completo do código em breve</Provisorio>
          </p>
        </div>
      </section>

      <section id="rotina" className="scroll-mt-32 bg-primary py-20 text-primary-foreground sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <p aria-hidden="true" className="font-hand text-3xl leading-none text-gold">
              capítulo 4
            </p>
          </Reveal>
          <TituloSecao etiqueta="Rotina escolar" claro className="mt-3" texto="Do portão de manhã ao clube no fim da tarde, o dia segue mais ou menos este caminho.">
            Um dia na U.A., do começo ao fim.
          </TituloSecao>
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {rotina.map((momento, i) => (
              <li key={momento}>
                <Reveal delay={i * 80} className="h-full rounded-lg bg-card p-5 text-foreground">
                  <p className="font-display text-3xl font-extrabold text-primary">{i + 1}</p>
                  <h3 className="mt-2 text-xl">{momento}</h3>
                </Reveal>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm font-bold">Os horários oficiais serão publicados em breve.</p>
        </div>
      </section>

      <section id="orientacoes" className="caderno scroll-mt-32 border-b-2 border-foreground bg-secondary py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <Capitulo numero={5} />
            <h2 className="mt-2 text-4xl sm:text-5xl">Orientações gerais</h2>
          </Reveal>
          <ul className="mt-10 max-w-3xl rounded-lg border-2 border-foreground bg-card px-6 shadow-papel">
            {orientacoes.map((o) => (
              <li key={o} className="border-b border-dashed border-foreground/30 py-4 font-hand text-2xl leading-snug last:border-0">
                ✓ {o}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="espacos" className="scroll-mt-32 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <Capitulo numero={6} />
            <h2 className="mt-2 text-4xl sm:text-5xl">Espaços da escola</h2>
          </Reveal>
          <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {espacos.map((e, i) => (
              <li key={e.nome}>
                <Reveal delay={i * 90} className="h-full overflow-hidden rounded-lg border-2 border-foreground bg-card">
                  <Foto imagem={e.imagem} className="aspect-[4/3] border-b-2 border-foreground" />
                  <div className="p-5">
                    <h3 className="text-xl">{e.nome}</h3>
                    <p className="mt-2 text-muted-foreground">{e.texto}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
          <Link to="/treinamento" className="group mt-8 inline-flex items-center gap-2 font-bold text-primary">
            <span className="border-b-2 border-gold pb-0.5">Conheça as instalações de treinamento</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section id="perguntas" className="scroll-mt-32 border-t-2 border-foreground bg-gold-soft py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <Reveal>
            <Capitulo numero={7} />
            <h2 className="mt-2 text-4xl sm:text-5xl">Perguntas frequentes</h2>
          </Reveal>
          <div className="mt-10 space-y-4">
            {perguntas.map((p) => (
              <details key={p.pergunta} className="group rounded-lg border-2 border-foreground bg-card">
                <summary className="grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_auto] items-center gap-4 p-5 font-display text-lg font-bold [&::-webkit-details-marker]:hidden">
                  {p.pergunta}
                  <Plus className="h-5 w-5 shrink-0 text-primary transition-transform group-open:rotate-45" />
                </summary>
                <div className="border-t-2 border-dashed border-foreground/30 p-5 leading-relaxed text-muted-foreground">
                  {p.resposta ?? <Provisorio>A secretaria responde em breve</Provisorio>}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
