import { demoTexts } from "./site-texts";
import type { Content, Photo } from "./types";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
function image(id: string) { return base + "/illustrations/" + id + ".svg"; }
function pair(a: string, b: string): Photo[] {
  return [{src:image(a),alt:"Ilustração de exemplo: etapa A",label:"Estudo A"},{src:image(b),alt:"Ilustração de exemplo: etapa B",label:"Estudo B"}];
}

export const demoContent: Content = {
  version: 1,
  siteTexts: demoTexts,
  heroPhoto: image("portrait"),
  about: {
    title: "Sobre o consultório",
    paragraphs: [
      "Este consultório é fictício. A página demonstra como apresentar um perfil profissional e organizar informações de atendimento de forma clara.",
      "Os textos, os exemplos e as ilustrações foram criados para esta demonstração; não representam uma profissional ou pacientes reais.",
    ],
    education: "Odontologia (exemplo)", practice: "Acompanhamento (exemplo)", location: "Local fictício",
  },
  treatments: [
    {id:"avaliacao",icon:"tooth",title:"Avaliação inicial",description:"Como apresentar a primeira consulta em um site profissional."},
    {id:"prevencao",icon:"shield",title:"Prevenção",description:"Exemplo de cartão para informações de rotina."},
    {id:"acompanhamento",icon:"heart",title:"Acompanhamento",description:"Exemplo de organização do atendimento de retorno."},
  ],
  resultsHeading: {title:"Galeria ilustrativa",subtitle:"Use os filtros ou amplie as imagens. São ilustrações abstratas, sem pessoas ou resultados reais."},
  clinicalCases: [
    {id:"demo-1",title:"Estudo de avaliação",description:"Exemplo de apresentação de conteúdo em duas etapas.",categories:["Avaliação"],images:pair("study-1","study-2")},
    {id:"demo-2",title:"Estudo de prevenção",description:"Exemplo de item visual da categoria prevenção.",categories:["Prevenção"],images:pair("study-2","study-3")},
    {id:"demo-3",title:"Estudo de acompanhamento",description:"Exemplo de item visual da categoria de acompanhamento.",categories:["Acompanhamento"],images:pair("study-3","study-1")},
  ],
  harmonyPhotos: [
    {id:"detail-1",src:image("study-1"),alt:"Composição abstrata em vinho",title:"Composição A",description:"Ilustração original."},
    {id:"detail-2",src:image("study-2"),alt:"Composição abstrata em areia",title:"Composição B",description:"Ilustração original."},
    {id:"detail-3",src:image("study-3"),alt:"Composição abstrata em rosé",title:"Composição C",description:"Ilustração original."},
  ],
  testimonials: [
    {id:"t1",author:"Exemplo fictício 1",quote:"Exemplo de depoimento curto para demonstrar a seção."},
    {id:"t2",author:"Exemplo fictício 2",quote:"Este texto demonstra a navegação entre cartões de avaliação."},
    {id:"t3",author:"Exemplo fictício 3",quote:"Nenhum depoimento foi fornecido por pacientes reais."},
  ],
};
