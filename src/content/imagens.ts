// Imagens do site: arquivos locais em src/assets (nenhuma contém personagens).
import refeitorio from "@/assets/ua-refeitorio.webp";
import terraco from "@/assets/ua-terraco.webp";
import clube from "@/assets/ua-clube.webp";
import festival from "@/assets/ua-festival.webp";
import campoUrbano from "@/assets/ua-campo-urbano.webp";
import resgate from "@/assets/ua-resgate.webp";
import ginasio from "@/assets/ua-ginasio.webp";
import uniforme from "@/assets/ua-uniforme.webp";
import auditorio from "@/assets/ua-auditorio.webp";
import oficina from "@/assets/ua-oficina.webp";
import biblioteca from "@/assets/ua-biblioteca.webp";
import corredor from "@/assets/ua-corredor.webp";
import entrada from "@/assets/ua-entrada.webp";
import estadio from "@/assets/ua-estadio.webp";
import fachada from "@/assets/ua-fachada.webp";
import hero from "@/assets/ua-hero.webp";
import sala from "@/assets/ua-sala.webp";
import treino from "@/assets/ua-treino.webp";

export type Imagem = { src: string; alt: string; largura: number; altura: number };

export const imagens = {
  hero: {
    src: hero,
    alt: "Torres envidraçadas da U.A. sob céu azul, com flores cosmos em primeiro plano",
    largura: 1920,
    altura: 1080,
  },
  fachada: {
    src: fachada,
    alt: "Fachada do edifício principal da U.A., com passarelas de vidro e três portas vermelhas",
    largura: 1200,
    altura: 675,
  },
  corredor: {
    src: corredor,
    alt: "Corredor envidraçado da U.A. iluminado pelo pôr do sol",
    largura: 1400,
    altura: 788,
  },
  sala: {
    src: sala,
    alt: "Sala de aula vazia, com carteiras de madeira e lousa verde",
    largura: 1400,
    altura: 788,
  },
  treino: {
    src: treino,
    alt: "Pista de atletismo e campo de treinamento com as torres da U.A. ao fundo",
    largura: 1400,
    altura: 788,
  },
  entrada: {
    src: entrada,
    alt: "Alameda de cerejeiras em flor que leva à entrada da U.A.",
    largura: 1400,
    altura: 933,
  },
  estadio: {
    src: estadio,
    alt: "Estádio vazio decorado com bandeirolas coloridas em dia de festival",
    largura: 1400,
    altura: 933,
  },
  biblioteca: {
    src: biblioteca,
    alt: "Biblioteca com estantes de madeira e grandes janelas de vidro",
    largura: 1400,
    altura: 933,
  },
  refeitorio: {
    src: refeitorio,
    alt: "Refeitório vazio, com mesas compridas, cadeiras coloridas e janelas de vidro",
    largura: 1400,
    altura: 933,
  },
  terraco: {
    src: terraco,
    alt: "Terraço da escola, com grade verde e vista para a cidade sob céu azul",
    largura: 1400,
    altura: 933,
  },
  clube: {
    src: clube,
    alt: "Sala de clube vazia, com instrumentos musicais, cavalete de pintura e troféus",
    largura: 1400,
    altura: 933,
  },
  festival: {
    src: festival,
    alt: "Pátio da escola decorado para um festival, com barracas coloridas, lanternas e bandeirolas",
    largura: 1400,
    altura: 933,
  },
  campoUrbano: {
    src: campoUrbano,
    alt: "Campo de treinamento em forma de bairro urbano, cercado por um muro com um grande portão de aço",
    largura: 1400,
    altura: 933,
  },
  resgate: {
    src: resgate,
    alt: "Interior de um centro de simulação de resgate sob uma grande cúpula de vidro, com áreas de ruínas, lago e montanha",
    largura: 1400,
    altura: 933,
  },
  ginasio: {
    src: ginasio,
    alt: "Ginásio de treinamento vazio, com piso de concreto, teto alto e colchonetes azuis",
    largura: 1400,
    altura: 933,
  },
  uniforme: {
    src: uniforme,
    alt: "Uniforme escolar pendurado em um cabide: blazer cinza-claro com detalhes verde-azulados, camisa branca e gravata vermelha",
    largura: 1050,
    altura: 1400,
  },
  auditorio: {
    src: auditorio,
    alt: "Auditório vazio preparado para uma cerimônia, com fileiras de cadeiras e palco de cortinas azuis",
    largura: 1400,
    altura: 933,
  },
  oficina: {
    src: oficina,
    alt: "Oficina de engenharia vazia, com bancadas, ferramentas e protótipos de equipamentos",
    largura: 1400,
    altura: 933,
  },
} satisfies Record<string, Imagem>;
