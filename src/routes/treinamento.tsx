import { createFileRoute } from "@tanstack/react-router";
import { Dumbbell, LifeBuoy, ShieldCheck, Swords, Zap } from "lucide-react";

import { Foto } from "@/components/site/Foto";
import { PageHero } from "@/components/site/PageHero";
import { Provisorio } from "@/components/site/Provisorio";
import { Reveal } from "@/components/site/Reveal";
import { TituloSecao } from "@/components/site/TituloSecao";
import { imagens } from "@/content/imagens";
import { criteriosDeAvaliacao, frentesDeTreino } from "@/content/paginas";
import { cabecalho } from "@/content/seo";

export const Route = createFileRoute("/treinamento")({
  head: () =>
    cabecalho(
      "Treinamento heroico — U.A. High School",
      "Como a U.A. prepara os estudantes para a carreira de herói: individualidades, simulações de combate e de resgate, preparação física e avaliações práticas.",
    ),
  component: Treinamento,
});

const icones = [Zap, Swords, LifeBuoy, Dumbbell];

const instalacoes = [
  { imagem: imagens.campoUrbano, tipo: "Campo urbano de simulação", uso: "Combate e resgate em ruas e prédios" },
  { imagem: imagens.resgate, tipo: "Centro de simulação de resgate", uso: "Cenários de desastre em ambiente controlado" },
  { imagem: imagens.ginasio, tipo: "Ginásio de treinamento", uso: "Individualidades e condicionamento" },
  { imagem: imagens.treino, tipo: "Pista e campo", uso: "Resistência, agilidade e testes físicos" },
];

function Treinamento() {
  return (
    <>
      <PageHero
        pagina="Treinamento heroico"
        etiqueta="Preparação prática"
        titulo={
          <>
            Herói não se improvisa. <span className="text-gold">Se treina.</span>
          </>
        }
        texto="Na U.A., o treinamento é parte do currículo: tem método, tem professor do lado e tem avaliação. O objetivo é formar profissionais, não colecionar vitórias."
        tom="navy"
        kanji="鍛"
        imagem={imagens.campoUrbano}
        legenda="campo urbano de simulação"
      />
      <div aria-hidden="true" className="listras h-4 border-b-2 border-foreground" />

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <TituloSecao
            etiqueta="As quatro frentes"
            cor="vermelho"
            texto="Cada frente tem aulas próprias, e todas se encontram nos exercícios práticos."
          >
            Poder, cabeça, coração e <span className="marca-texto">fôlego</span>.
          </TituloSecao>
          <ol className="mt-12 grid gap-5 md:grid-cols-2">
            {frentesDeTreino.map((f, i) => {
              const Icone = icones[i] ?? Zap;
              return (
                <li key={f.titulo}>
                  <Reveal
                    delay={(i % 2) * 100}
                    className="relative h-full overflow-hidden rounded-lg border-2 border-foreground bg-navy-deep p-7 text-primary-foreground sm:p-9"
                  >
                    <p
                      aria-hidden="true"
                      className="absolute -right-2 -top-6 font-display text-[9rem] font-extrabold leading-none text-primary-foreground/10"
                    >
                      {i + 1}
                    </p>
                    <span className="flex size-14 items-center justify-center rounded-md bg-gold text-foreground">
                      <Icone className="h-7 w-7" aria-hidden="true" />
                    </span>
                    <h3 className="mt-6 text-2xl sm:text-3xl">{f.titulo}</h3>
                    <p className="mt-3 leading-relaxed text-primary-foreground/85">{f.texto}</p>
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {f.pontos.map((p) => (
                        <li
                          key={p}
                          className="rounded-full border border-primary-foreground/40 px-3 py-1 text-sm font-bold"
                        >
                          {p}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="border-y-2 border-foreground bg-secondary py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <TituloSecao
            etiqueta="Instalações de treinamento"
            cor="azul"
            texto="Ambientes construídos para errar com segurança antes de acertar lá fora."
          >
            Onde o treino acontece.
          </TituloSecao>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2">
            {instalacoes.map((inst, i) => (
              <li key={inst.tipo}>
                <Reveal delay={(i % 2) * 100}>
                  <figure className="group overflow-hidden rounded-lg border-2 border-foreground bg-card">
                    <div className="overflow-hidden">
                      <Foto
                        imagem={inst.imagem}
                        className="aspect-[16/10]"
                      />
                    </div>
                    <figcaption className="border-t-2 border-foreground p-5">
                      <p className="font-display text-xl font-bold">{inst.tipo}</p>
                      <p className="mt-1 text-muted-foreground">{inst.uso}</p>
                      <p className="mt-3">
                
                      </p>
                    </figcaption>
                  </figure>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <TituloSecao
              etiqueta="Avaliações práticas"
              texto="Nos treinos, a nota não mede só quem chegou primeiro. Os professores observam como cada estudante age do começo ao fim do exercício."
            >
              Como o treino vira <span className="rabisco">nota</span>.
            </TituloSecao>
            <Reveal className="mt-8 grid grid-cols-[auto_minmax(0,1fr)] gap-4 rounded-lg border-2 border-foreground bg-gold-soft p-5">
              <ShieldCheck className="h-8 w-8 shrink-0 text-primary" aria-hidden="true" />
              <p className="font-medium leading-relaxed">
                Segurança em primeiro lugar: Os exercícios são supervisionados e progressivos.
              </p>
            </Reveal>
          </div>
          <Reveal delay={120} className="caderno rounded-lg border-2 border-foreground bg-card p-7 shadow-papel sm:p-9">
            <p className="font-hand text-3xl leading-none text-red">boletim de treino</p>
            <ol className="mt-5 divide-y divide-dashed divide-foreground/30">
              {criteriosDeAvaliacao.map((c, i) => (
                <li key={c.titulo} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 py-4">
                  <span className="font-display text-2xl font-extrabold text-primary">{i + 1}.</span>
                  <div>
                    <h3 className="text-xl">{c.titulo}</h3>
                    <p className="mt-1 text-muted-foreground">{c.texto}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-4">
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
