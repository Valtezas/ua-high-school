import abbysFoto from "@/assets/professores/abbys.png";

export type Docente = {
  id: string;
  nome: string | null;
  disciplina: string | null;
  departamento: string | null;
  especializacoes: string[];
  formacao: string[];
  biografia: string | null;
  imagem?: string;
};

export const docentes: Docente[] = [
 {
  id: "docente-1",
  nome: "Shima Abbys",
  disciplina: "Individualidade",
  departamento: "Heróis",
  especializacoes: [
    "Combate Com Uso De Individualidade",
    "Combate Corpo-a-Corpo"
  ],
  formacao: ["U.A. High School — Curso de Heróis"],
  biografia: "Abbys concluiu sua formação há seis anos e, desde então, construiu uma trajetória marcada pela dedicação e pela experiência no universo heroico. Antes de integrar o corpo docente da U.A., trabalhou como assistente da heroína número 2 do Japão, acompanhando de perto operações profissionais, treinamentos e missões de campo.",
  imagem: abbysFoto
  
},
];

export const equipeInstitucional = [
  {
    area: "Direção",
    responsavel: "Star Of Hope",
    texto: "Conduz a escola e responde pelas decisões institucionais.",
  },
  {
    area: "Coordenação",
    responsavel: "Tomoe Gozen",
    texto: "Organiza turmas, currículos e o dia a dia acadêmico.",
  },
  {
    area: "Apoio ao estudante",
    responsavel: "Shima Abbys",
    texto: "Acolhe, orienta e cuida do bem-estar de quem estuda aqui.",
  },
];