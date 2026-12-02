"use client";
import { useState } from "react";
import { demoContent } from "@/lib/content";

export default function DemoEditor() {
  const [text,setText]=useState(demoContent.siteTexts.heroTitle);
  const [subtitle,setSubtitle]=useState(demoContent.siteTexts.heroSubtitle);
  return (
    <main className="admin-shell">
      <header className="admin-topbar"><div className="admin-brand"><span className="admin-monogram">PP</span><div><strong>Portfólio profissional</strong><small>Painel demonstrativo</small></div></div><a href="../">Ver portfólio</a></header>
      <div className="admin-heading"><p className="admin-eyebrow">DEMONSTRAÇÃO</p><h1>Experimente editar o portfólio</h1><p>Altere o título e a descrição no exemplo abaixo. As mudanças aparecem só nesta tela, sem login, envio ou salvamento.</p></div>
      <div className="admin-workspace">
        <section className="admin-card"><h2>Conteúdo de exemplo</h2>
          <label>Título <input maxLength={100} value={text} onChange={e=>setText(e.target.value)}/></label>
          <label>Descrição <textarea rows={4} maxLength={240} value={subtitle} onChange={e=>setSubtitle(e.target.value)}/></label>
          <button type="button" className="admin-primary" onClick={()=>{setText(demoContent.siteTexts.heroTitle);setSubtitle(demoContent.siteTexts.heroSubtitle)}}>Restaurar exemplo</button>
        </section><section className="admin-card" aria-label="Prévia da edição"><h2>Prévia</h2><h3>{text || "Sem título"}</h3><p>{subtitle || "Sem descrição"}</p></section>
      </div>
    </main>
  );
}
