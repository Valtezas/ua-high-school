import { createFileRoute } from "@tanstack/react-router";
import { Send } from "lucide-react";
import { useState, type FormEvent } from "react";

import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { assuntos } from "@/content/paginas";
import { cabecalho } from "@/content/seo";


export const Route = createFileRoute("/contato")({
  head: () =>
    cabecalho(
      "Contato — U.A. High School",
      "Fale com a U.A. High School: secretaria, admissões, visitas e endereço da escola.",
    ),
  component: Contato,
});

const campo =
  "mt-2 w-full rounded-md border-2 border-foreground bg-card px-4 py-3 text-base outline-hidden focus-visible:ring-3 focus-visible:ring-ring";

const contatos = [
  {
    nome: "Secretaria",
    email: "secretaria@ua-highschool.example",
    horario: "Segunda a sexta, das 8h às 17h",
  },
  {
    nome: "Admissões",
    email: "admissoes@ua-highschool.example",
    horario: "Segunda a sexta, das 9h às 16h",
  },
  {
    nome: "Imprensa e visitas",
    email: "comunicacao@ua-highschool.example",
    horario: "Segunda a sexta, das 9h às 17h",
  },
];

function Contato() {
  const [enviado, setEnviado] = useState(false);

  function aoEnviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setEnviado(true);
  }

  return (
    <>
      <PageHero
        pagina="Contato"
        etiqueta="Fale com a gente"
        titulo={
          <>
            Tem uma pergunta? <span className="marca-texto">A porta está aberta.</span>
          </>
        }
        texto="Dúvidas sobre admissões, visitas ou a vida na escola: a secretaria é o melhor lugar para começar."
        tom="ceu"
        kanji="話"
      >
        <div className="relative mx-auto max-w-sm -rotate-2 border-2 border-foreground bg-gold p-8 shadow-pop">
          <span
            aria-hidden="true"
            className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 rotate-2 bg-card/90"
          />
          <p className="font-hand text-4xl leading-tight">
            passe na secretaria! estamos por aqui para ajudar :)
          </p>
          <p className="mt-6 text-sm font-bold uppercase tracking-[0.14em]">— Equipe da U.A.</p>
        </div>
      </PageHero>

      <section className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <h2 className="text-4xl sm:text-5xl">Onde nos encontrar</h2>
            <ul className="mt-8 space-y-4">
  {contatos.map((contato) => (
    <li
      key={contato.nome}
      className="rounded-lg border-2 border-foreground bg-card p-5"
    >
      <h3 className="text-xl font-bold">{contato.nome}</h3>

      <a
        href={`mailto:${contato.email}`}
        className="mt-3 block text-sm font-medium text-primary underline-offset-4 hover:underline"
      >
        {contato.email}
      </a>

      <p className="mt-2 text-sm text-muted-foreground">
        {contato.horario}
      </p>
    </li>
  ))}

  <li className="rounded-lg border-2 border-foreground bg-card p-5">
  <h3 className="text-xl font-bold">Endereço e como chegar</h3>

  <p className="mt-3 text-sm text-muted-foreground">
    Musutafu, Japão — campus da U.A. High School.
  </p>

  <p className="mt-2 text-xs text-muted-foreground">
    Localização fictícia pertencente ao universo do RPG.
  </p>
</li>
</ul>
          </Reveal>

          <Reveal delay={120}>
            <form
              onSubmit={aoEnviar}
              className="rounded-lg border-2 border-foreground bg-gold-soft p-6 shadow-pop sm:p-9"
            >
              <p className="font-hand text-3xl leading-none text-red">escreva para a escola</p>
              <h2 className="mt-2 text-3xl sm:text-4xl">Envie uma mensagem</h2>
              <p className="mt-4 rounded-md border border-dashed border-foreground/50 bg-card p-3 text-sm font-medium">
                Formulário demonstrativo.
              </p>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-bold">
                  Nome
                  <input name="nome" type="text" autoComplete="name" required className={campo} />
                </label>
                <label className="block text-sm font-bold">
                  E-mail
                  <input name="email" type="email" autoComplete="email" required className={campo} />
                </label>
              </div>

              <fieldset className="mt-5">
                <legend className="text-sm font-bold">Assunto</legend>
                <div className="mt-2 flex flex-wrap gap-2">
                  {assuntos.map((a, i) => (
                    <label key={a} className="cursor-pointer">
                      <input
                        type="radio"
                        name="assunto"
                        value={a}
                        defaultChecked={i === 0}
                        className="peer sr-only"
                      />
                      <span className="inline-block rounded-full border-2 border-foreground bg-card px-4 py-2 text-sm font-bold transition-colors peer-checked:bg-primary peer-checked:text-primary-foreground peer-focus-visible:ring-3 peer-focus-visible:ring-ring">
                        {a}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <label className="mt-5 block text-sm font-bold">
                Mensagem
                <textarea name="mensagem" rows={5} required className={campo} />
              </label>

              <button
                type="submit"
                className="group mt-6 inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 text-sm font-bold text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                Enviar mensagem
                <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>

              <p role="status" className="mt-4 min-h-6 text-sm font-bold text-primary">
                {enviado && "Formulário demonstrativo: a mensagem não foi enviada de verdade."}
              </p>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}
