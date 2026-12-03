import { demoTexts } from "./site-texts";
import type { Content, Photo } from "./types";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
function image(id: string) {
  return `${base}/illustrations/${id}.webp`;
}

const studies = {
  "study-1": { src: image("study-1"), alt: "Modelo odontológico didático em um suporte rosado" },
  "study-2": { src: image("study-2"), alt: "Sala de atendimento fictícia com cadeira odontológica" },
  "study-3": { src: image("study-3"), alt: "Espelho odontológico e alinhador em uma bancada" },
};

function pair(a: keyof typeof studies, b: keyof typeof studies): Photo[] {
  return [
    { ...studies[a], label: "Imagem A" },
    { ...studies[b], label: "Imagem B" },
  ];
}

export const demoContent: Content = {
  version: 1,
  siteTexts: demoTexts,
  heroPhoto: image("portrait"),
  about: {
    title: "Sobre o consultório",
    paragraphs: [
      "Este consultório é fictício. A página demonstra como apresentar um perfil profissional e organizar informações de atendimento de forma clara.",
      "Os textos e as imagens geradas por IA são fictícios.",
    ],
    education: "Odontologia (exemplo)", practice: "Acompanhamento (exemplo)", location: "Local fictício",
  },
  treatments: [
    {id:"avaliacao",icon:"tooth",title:"Avaliação inicial",description:"Como apresentar a primeira consulta em um site profissional."},
    {id:"prevencao",icon:"shield",title:"Prevenção",description:"Exemplo de cartão para informações de rotina."},
    {id:"acompanhamento",icon:"heart",title:"Acompanhamento",description:"Exemplo de organização do atendimento de retorno."},
  ],
  resultsHeading: {title:"Galeria ilustrativa",subtitle:"Use os filtros ou amplie as imagens. As cenas foram geradas por IA e não mostram pacientes nem resultados clínicos reais."},
  clinicalCases: [
    {id:"demo-1",title:"Estudo de avaliação",description:"Exemplo de apresentação de conteúdo em duas etapas.",categories:["Avaliação"],images:pair("study-1","study-2")},
    {id:"demo-2",title:"Estudo de prevenção",description:"Exemplo de item visual da categoria prevenção.",categories:["Prevenção"],images:pair("study-2","study-3")},
    {id:"demo-3",title:"Estudo de acompanhamento",description:"Exemplo de item visual da categoria de acompanhamento.",categories:["Acompanhamento"],images:pair("study-3","study-1")},
  ],
  harmonyPhotos: [
    { id: "detail-1", ...studies["study-1"], title: "Modelo didático", description: "Imagem gerada por IA." },
    { id: "detail-2", ...studies["study-2"], title: "Consultório fictício", description: "Imagem gerada por IA." },
    { id: "detail-3", ...studies["study-3"], title: "Detalhes odontológicos", description: "Imagem gerada por IA." },
  ],
  testimonials: [
    {id:"t1",author:"Exemplo fictício 1",quote:"Exemplo de depoimento curto para demonstrar a seção."},
    {id:"t2",author:"Exemplo fictício 2",quote:"Este texto demonstra a navegação entre cartões de avaliação."},
    {id:"t3",author:"Exemplo fictício 3",quote:"Nenhum depoimento foi fornecido por pacientes reais."},
  ],
};
