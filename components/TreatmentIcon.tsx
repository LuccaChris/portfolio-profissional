import type { ReactNode } from "react";
export const treatmentIcons = ["tooth", "tooth-plus", "sparkles", "lips", "heart", "star", "shield", "smile", "sun", "droplet"] as const;
export const treatmentIconLabels: Record<string,string> = {
  tooth:"Dente", "tooth-plus":"Dente e cuidado", sparkles:"Brilho", lips:"Lábios",
  heart:"Coração", star:"Estrela", shield:"Proteção", smile:"Sorriso", sun:"Sol", droplet:"Gota",
};
const paths: Record<string,ReactNode> = {
  tooth: <path d="M12 5.5C10.8 4.3 9.4 3.8 8 4.2 6.2 4.7 5 6.5 5 8.8c0 2 .5 3.3 1 5.2.4 1.7.6 3.6 1 4.7.3 1 1.5 1.2 1.9.2.5-1.3.6-3 1-4.2.3-.9 1.9-.9 2.2 0 .4 1.2.5 2.9 1 4.2.4 1 1.6.8 1.9-.2.4-1.1.6-3 1-4.7.5-1.9 1-3.2 1-5.2 0-2.3-1.2-4.1-3-4.6-1.4-.4-2.8.1-4 1.3Z" />,
  "tooth-plus": <><path d="M12 5.5C10.8 4.3 9.4 3.8 8 4.2 6.2 4.7 5 6.5 5 8.8c0 2 .5 3.3 1 5.2.4 1.7.6 3.6 1 4.7.3 1 1.5 1.2 1.9.2.5-1.3.6-3 1-4.2.3-.9 1.9-.9 2.2 0 .4 1.2.5 2.9 1 4.2.4 1 1.6.8 1.9-.2.4-1.1.6-3 1-4.7.5-1.9 1-3.2 1-5.2 0-2.3-1.2-4.1-3-4.6-1.4-.4-2.8.1-4 1.3Z" /><path d="M9.6 8.4h4.8M12 6v4.8" /></>,
  sparkles: <><path d="M12 3.5 13.4 8 18 9.4 13.4 10.8 12 15.4 10.6 10.8 6 9.4 10.6 8 12 3.5Z" /><path d="M18.5 14.5l.7 2.1 2.1.7-2.1.7-.7 2.1-.7-2.1-2.1-.7 2.1-.7.7-2.1Z" /><path d="M5.5 13l.5 1.6 1.6.5-1.6.5L5.5 17 5 15.6 3.4 15.1 5 14.6 5.5 13Z" /></>,
  lips: <><path d="M3 12.2c2.2-2.7 4.4-4 6.2-3.6 1 .2 1.8.8 2.8 1.8 1-1 1.8-1.6 2.8-1.8 1.8-.4 4 .9 6.2 3.6-2.6 3.4-5.6 5.1-9 5.1s-6.4-1.7-9-5.1Z" /><path d="M3 12.2h18" /></>,
  heart:<path d="M20.8 8.5c0 4.1-8.8 10.3-8.8 10.3S3.2 12.6 3.2 8.5a4.6 4.6 0 0 1 8.8-1.7 4.6 4.6 0 0 1 8.8 1.7Z"/>,
  star:<path d="m12 2 3.1 6.4 7.1 1-5.1 5 1.2 7.1-6.3-3.3-6.3 3.3 1.2-7.1-5.1-5 7.1-1Z"/>,
  shield:<path d="M12 2 20 5v6c0 5-3.4 8-8 11-4.6-3-8-6-8-11V5l8-3Z"/>,
  smile:<><circle cx="12" cy="12" r="9"/><path d="M8 14c2 3 6 3 8 0M8.5 9h.01M15.5 9h.01"/></>,
  sun:<><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2"/></>,
  droplet:<path d="M12 2C9 7 5 11 5 15a7 7 0 0 0 14 0c0-4-4-8-7-13Z"/>,
};
export function TreatmentIcon({name}:{name:string}) {
  return <svg className="ico ico-lg" viewBox="0 0 24 24" aria-hidden="true">{paths[name] || paths.tooth}</svg>;
}
