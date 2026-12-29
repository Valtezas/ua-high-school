import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Pin } from "lucide-react";

import { Foto } from "@/components/site/Foto";
import { Provisorio } from "@/components/site/Provisorio";
import { Reveal } from "@/components/site/Reveal";
import { imagens } from "@/content/imagens";
import { editorias, mural } from "@/content/paginas";
import { cabecalho } from "@/content/seo";
import { comunicados, noticias } from "@/content/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/noticias")({
  head: () =>
    cabecalho(
      "Notícias e comunicados — U.A. High School",
      "O portal de notícias da U.A. High School: notícias institucionais, comunicados da direção, destaques estudantis e o mural de avisos.",
    ),
  component: Noticias,
});

const coresAviso = [
  "bg-gold -rotate-2",
  "bg-card rotate-1",
  "bg-sakura -rotate-1",
  "bg-gold-soft rotate-2",
  "bg-card -rotate-1",
  "bg-gold rotate-1",
];

const avisos = [
  {
    tema: "Clubes",
    mensagem: "As inscrições para os clubes estudantis estão abertas. Procure a coordenação para conhecer as atividades disponíveis.",
  },
  {
    tema: "Biblioteca",
    mensagem: "A biblioteca está aberta para estudos, pesquisas e empréstimos de livros. Respeite o silêncio e os horários de funcionamento.",
  },
  {
    tema: "Achados e perdidos",
    mensagem: "Encontrou ou perdeu algum objeto pelo campus? Procure a secretaria para consultar os itens encontrados.",
  },
  {
    tema: "Refeitório",
    mensagem: "O refeitório funciona diariamente nos intervalos e horários de almoço. Consulte a programação especial do dia.",
  },
  {
    tema: "Secretaria",
    mensagem: "Dúvidas sobre documentos, registros ou informações escolares? A secretaria está disponível para atender os estudantes.",
  },
  {
    tema: "Treinos",
    mensagem: "Os estudantes devem conferir os avisos dos professores antes das atividades práticas e dos treinamentos.",
  },
];

function Chapeu({ children }: { children: string }) {
  return <p className="text-xs font-bold uppercase tracking-[0.14em] text-red">{children}</p>;
}

function Noticias() {
  return (
    <>
      {/* Cabeçalho de jornal */}
      <section className="bg-background pt-28 md:pt-36">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <nav aria-label="Você está aqui" className="flex flex-wrap items-center gap-3 text-sm font-bold">
            <Link
              to="/"
              className="group inline-flex items-center gap-2 rounded-full border-2 border-foreground px-4 py-2 transition-colors hover:bg-foreground hover:text-background"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              Página inicial
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="opacity-80">
              Notícias e comunicados
            </span>
          </nav>

          <div className="mt-8 border-y-4 border-double border-foreground py-6 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-muted-foreground">
              Portal oficial de notícias da U.A. High School
            </p>
            <h1 className="mt-3 text-5xl font-extrabold leading-none sm:text-7xl lg:text-8xl">
              U.A. <span className="marca-texto">Notícias</span>
            </h1>
            <p lang="ja" aria-hidden="true" className="mt-3 tracking-[0.5em] text-primary">
              雄英新聞
            </p>
          </div>
          <p className="border-b-2 border-foreground py-3 text-center text-sm text-muted-foreground">
            Nesta edição: direção, vida dos estudantes, aulas, eventos e o mural.
          </p>
        </div>
      </section>

      {/* Manchete e notícias institucionais */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[1.6fr_1fr]">
          <Reveal>
            <article>
              <div className="overflow-hidden rounded-lg border-2 border-foreground">
                <Foto imagem={imagens.festival} prioridade className="aspect-[16/9]" />
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <span className="rounded-md bg-red px-2 py-1 text-xs font-bold uppercase tracking-[0.14em] text-primary-foreground">
                  Manchete
                </span>
                <Chapeu>Institucional · Data a definir</Chapeu>
              </div>
              <h2 className="mt-3 text-4xl leading-[1.05] sm:text-5xl">A primeira manchete está a caminho</h2>
              <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground sm:text-lg">
                A redação do jornal escolar ainda está preparando esta edição. Volte em breve.
              </p>
            </article>
          </Reveal>

          <div className="lg:border-l-2 lg:border-foreground lg:pl-10">
            <h2 className="border-b-2 border-foreground pb-2 font-display text-lg font-extrabold uppercase tracking-wide">
              Notícias institucionais
            </h2>
            <ol className="divide-y divide-dashed divide-foreground/30">
              {noticias.map((noticia, i) => (
                <li key={noticia.titulo}>
                  <Reveal delay={(i + 1) * 80} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 py-5">
                    <span className="font-display text-4xl font-extrabold leading-none text-primary/30">{i + 1}</span>
                    <article>
                      <Chapeu>{`${noticia.categoria} · ${noticia.data}`}</Chapeu>
                      <h3 className="mt-2 text-xl">{noticia.titulo}</h3>
                      <p className="mt-2 text-sm text-muted-foreground">{noticia.texto}</p>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Comunicados da direção */}
      <section className="border-y-2 border-foreground bg-primary py-16 text-primary-foreground sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-4xl sm:text-5xl">Comunicados da direção</h2>
            <p className="font-hand text-3xl leading-none text-gold">leitura obrigatória!</p>
          </Reveal>
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {comunicados.map((c, i) => (
              <li key={c.numero}>
                <Reveal delay={(i + 1) * 90} className="h-full rounded-lg bg-card p-6 text-foreground">
                  <div className="flex items-center justify-between gap-3 border-b-2 border-dashed border-foreground/30 pb-3 text-xs font-bold uppercase tracking-[0.14em]">
                    <span>Comunicado nº {c.numero}</span>
                    <span className="text-muted-foreground">{c.data}</span>
                  </div>
                  <h3 className="mt-4 text-xl">{c.titulo}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.texto}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      
{/* Editorias */}
<section className="py-16 sm:py-24">
  <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-3 lg:gap-10">
    {[
      {
        nome: "Destaque estudantil",
        texto: "Talentos que chamam a atenção dentro e fora da U.A.",
        noticias: [
          {
            titulo: "Miyuki conquista olhares de grandes heróis",
            texto:
              "Miyuki continua sendo um dos grandes destaques da turma 1-A. Seu desempenho e potencial têm despertado o interesse de diversos heróis profissionais, que acompanham de perto sua evolução na academia.",
          },
          {
            titulo: "Um futuro promissor pela frente",
            texto:
              "O reconhecimento crescente demonstra o quanto os estudantes da U.A. vêm se destacando. Para todos, este é apenas mais um passo em uma trajetória que promete grandes conquistas.",
          },
        ],
      },
      {
        nome: "Orgulho da U.A.",
        texto: "Os talentos que representam a excelência da academia.",
        noticias: [
          {
            titulo: "BIG THREE: o orgulho do terceiro ano",
            texto:
              "Os estudantes do terceiro ano da U.A. são considerados alguns dos jovens heróis mais promissores entre as academias. Entre eles, o grupo conhecido como BIG THREE se destaca por suas conquistas, com os três integrantes alcançando o primeiro lugar nos torneios em que participaram.",
          },
          {
            titulo: "U.A. em intercâmbio internacional",
            texto:
              "Os três integrantes do BIG THREE estão atualmente em intercâmbio internacional, levando o nome da U.A. para diferentes partes do mundo: um na França, outro no Brasil e o terceiro na África do Sul. Uma oportunidade de ampliar experiências e representar a academia além das fronteiras.",
          },
        ],
      },
      {
        nome: "Vida acadêmica",
        texto: "A rotina escolar, os encontros e os eventos que movimentam o campus.",
        noticias: [
          {
            titulo: "As aulas estão de volta!",
            texto:
              "Após o período de recesso, os corredores da U.A. voltam a ganhar movimento. Os estudantes retomam suas atividades, reencontram colegas e professores e se preparam para mais uma etapa de aprendizado e treinamento.",
          },
          {
            titulo: "Show de Talentos promete movimentar a U.A.",
            texto:
              "A academia se prepara para receber o Show de Talentos, um momento dedicado à criatividade e às habilidades dos estudantes. A expectativa é de apresentações variadas, integração entre as turmas e muita diversão para toda a comunidade escolar.",
          },
        ],
      },
    ].map((editoria, i) => (
      <Reveal key={editoria.nome} delay={i * 100}>
        <h2 className="border-b-4 border-foreground pb-2 text-2xl">
          {editoria.nome}
        </h2>

        <p className="mt-3 text-sm text-muted-foreground">
          {editoria.texto}
        </p>

        <ol className="mt-2 divide-y divide-dashed divide-foreground/30">
          {editoria.noticias.map((noticia) => (
            <li key={noticia.titulo} className="py-5">
              <article>
                <h3 className="text-xl">{noticia.titulo}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {noticia.texto}
                </p>
              </article>
            </li>
          ))}
        </ol>
      </Reveal>
    ))}
  </div>
</section>

      {/* Mural de avisos */}
      <section className="pontilhado border-t-2 border-foreground bg-sky py-16 text-foreground sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <p className="font-hand text-3xl leading-none text-red">visto no corredor</p>
            <h2 className="mt-2 text-4xl sm:text-5xl">Mural de avisos</h2>
          </Reveal>
          <ul className="mt-12 grid gap-8 rounded-xl border-8 border-navy-deep bg-card p-5 text-foreground sm:grid-cols-2 sm:p-8 lg:grid-cols-3">
            
{avisos.map((aviso, i) => (
  <li key={aviso.tema}>
    <Reveal
      delay={(i % 3) * 90}
      className={cn(
        "relative h-full border-2 border-foreground p-6 pt-8 shadow-papel",
        coresAviso[i] ?? "bg-card",
      )}
    >
      <Pin
        aria-hidden="true"
        className="absolute -top-3 left-1/2 h-7 w-7 -translate-x-1/2 fill-red text-foreground"
      />

      <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">
        {aviso.tema}
      </p>

      <p className="mt-3 font-hand text-xl leading-relaxed">
        {aviso.mensagem}
      </p>
    </Reveal>
  </li>
))}
          </ul>
        </div>
      </section>
    </>
  );
}