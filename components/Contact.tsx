"use client";
import { useState } from "react";
import type { SiteTexts } from "@/lib/site-texts";
export default function Contact({ texts }: { texts: SiteTexts }) {
  const [service, setService] = useState("Avaliação inicial");
  const [time, setTime] = useState("Manhã, 09h");
  const [done, setDone] = useState(false);
  return (
    <>
      <section className="why" id="contato">
        <div className="why-copy">
          <h2>{texts.contactTitle}</h2>

          <ul className="why-list">
            <li>
              <svg
                className="ico ico-lg"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M12 5 3 9l9 4 9-4-9-4Z" />
                <path d="M7 11v4c0 1.4 2.2 2.5 5 2.5s5-1.1 5-2.5v-4M21 9v5" />
              </svg>
              <span>
                {texts.contactBenefit1}
              </span>
            </li>
            <li>
              <svg
                className="ico ico-lg"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M12 5.5C10.8 4.3 9.4 3.8 8 4.2 6.2 4.7 5 6.5 5 8.8c0 2 .5 3.3 1 5.2.4 1.7.6 3.6 1 4.7.3 1 1.5 1.2 1.9.2.5-1.3.6-3 1-4.2.3-.9 1.9-.9 2.2 0 .4 1.2.5 2.9 1 4.2.4 1 1.6.8 1.9-.2.4-1.1.6-3 1-4.7.5-1.9 1-3.2 1-5.2 0-2.3-1.2-4.1-3-4.6-1.4-.4-2.8.1-4 1.3Z" />
              </svg>
              <span>
                {texts.contactBenefit2}
              </span>
            </li>
            <li>
              <svg
                className="ico ico-lg"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <circle cx="12" cy="9" r="2.6" />
                <circle cx="5.5" cy="10.5" r="2" />
                <circle cx="18.5" cy="10.5" r="2" />
                <path d="M7.5 17.5c.6-2.2 2.3-3.4 4.5-3.4s3.9 1.2 4.5 3.4M2.5 16.5c.4-1.6 1.5-2.5 3-2.5M21.5 16.5c-.4-1.6-1.5-2.5-3-2.5" />
              </svg>
              <span>
                {texts.contactBenefit3}
              </span>
            </li>
            <li>
              <svg
                className="ico ico-lg"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="m12 4 2.5 5.1 5.5.8-4 3.9 1 5.6-5-2.7-5 2.7 1-5.6-4-3.9 5.5-.8L12 4Z" />
              </svg>
              <span>
                {texts.contactBenefit4}
              </span>
            </li>
            <li>
              <svg
                className="ico ico-lg"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3Z" />
              </svg>
              <span>
                {texts.contactBenefit5}
              </span>
            </li>
          </ul>
        </div>

        <aside className="why-cta">
          <p className="script">{texts.contactScript}</p>

          <div className="demo-simulation">
            <label htmlFor="demo-service">Serviço de exemplo</label>
            <select id="demo-service" value={service} onChange={(e)=>{setService(e.target.value);setDone(false)}}>
              <option>Avaliação inicial</option><option>Prevenção</option><option>Acompanhamento</option>
            </select>
            <label htmlFor="demo-time">Horário de exemplo</label>
            <select id="demo-time" value={time} onChange={(e)=>{setTime(e.target.value);setDone(false)}}>
              <option>Manhã, 09h</option><option>Tarde, 14h</option><option>Tarde, 16h</option>
            </select>
            <button className="btn btn-solid" type="button" onClick={()=>setDone(true)}>Simular solicitação</button>
            <small role="status">{done ? service + " · " + time + ". Nenhuma reserva foi criada." : ""}</small>
          </div>

          <small>{texts.contactNote}</small>
        </aside>
      </section>
    </>
  );
}
