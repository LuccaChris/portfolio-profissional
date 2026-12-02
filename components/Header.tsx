"use client";
import { useState } from "react";
import type { SiteTexts } from "@/lib/site-texts";

export default function Header({ texts }: { texts: SiteTexts }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#inicio">
          <span className="brand-mark">PP</span>
          <span className="brand-text">
            <strong>{texts.brand}</strong>
            <small>
              {texts.brandSubtitle.split("\n").map((line, i) => <span key={i}>{line}<br /></span>)}
            </small>
          </span>
        </a>

        <nav
          className={`site-nav${open ? " is-open" : ""}`}
          onClick={() => setOpen(false)}
          id="nav"
        >
          <a href="#inicio">{texts.navHome}</a>
          <a href="#sobre">{texts.navAbout}</a>
          <a href="#tratamentos">{texts.navTreatments}</a>
          <a href="#resultados">{texts.navResults}</a>
          <a href="#depoimentos">{texts.navTestimonials}</a>
          <a href="#contato">{texts.navContact}</a>
        </nav>

        <a
          className="btn btn-solid header-cta"
          href="#contato"
        >
          <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20 12a8 8 0 0 1-11.9 7L4 20l1.1-4A8 8 0 1 1 20 12Z" />
            <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5.6 0 1-.5 1-1l-1.4-.7-1 .8a5 5 0 0 1-2.2-2.2l.8-1L11 9.5c-.5 0-1 .4-1 1" />
          </svg>
          Simular avaliação
        </a>

        <button
          className="nav-toggle"
          type="button"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          aria-controls="nav"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </header>
    </>
  );
}
