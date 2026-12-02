const legacy: Record<string,string> = {
  odontologia:"Odontologia", harmonizacao:"Harmonização",
  clareamento:"Clareamento", restauracoes:"Restaurações",
};
export function categoryKey(value: string) {
  return value.trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("pt-BR").replace(/\s+/g," ");
}
export function categoryLabel(value: string) {
  return legacy[categoryKey(value)] || value.trim();
}
