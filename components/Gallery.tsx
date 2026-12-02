"use client";
import Carousel from "@/components/Carousel";
import { useEffect, useRef, useState } from "react";
import type { ClinicalCase, HarmonyPhoto, SectionHeading } from "@/lib/types";
import type { SiteTexts } from "@/lib/site-texts";
import { categoryLabel, categoryKey } from "@/lib/categories";

type Photo = { src: string; alt: string };

export default function Gallery({
  clinicalCases,
  harmonyPhotos,
  heading,
  texts,
}: {
  clinicalCases: ClinicalCase[];
  harmonyPhotos: HarmonyPhoto[];
  heading: SectionHeading;
  texts: SiteTexts;
}) {
  const [filter, setFilter] = useState("todos");
  const filters = [
    ["todos", "Todos"],
    ...Array.from(new Set(clinicalCases.flatMap(item => item.categories.map(categoryKey))))
      .filter(Boolean)
      .map(key => [key, categoryLabel(clinicalCases.flatMap(item => item.categories).find(cat => categoryKey(cat) === key) || key)]),
  ];
  const [selected, setSelected] = useState<Photo | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!selected) return;
    const element = dialog.current;
    const previousOverflow = document.body.style.overflow;
    element?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      element?.close();
      document.body.style.overflow = previousOverflow;
      trigger.current?.focus();
    };
  }, [selected]);

  function photoButton(photo: Photo) {
    return (
      <button
        type="button"
        className="photo-button"
        aria-label={`Ampliar: ${photo.alt}`}
        onClick={(event) => {
          trigger.current = event.currentTarget;
          setSelected(photo);
        }}
      >
        <img src={photo.src} alt={photo.alt} loading="lazy" />
      </button>
    );
  }

  return (
    <>
      <section className="results" id="resultados">
        <header className="section-head with-filters">
          <div>
            <h2>{heading.title}</h2>
            <p>{heading.subtitle}</p>
          </div>
          <div className="filters" role="group" aria-label="Filtrar casos">
            {filters.map(([value, label]) => (
              <button
                key={value}
                type="button"
                className={`chip${filter === value ? " is-active" : ""}`}
                aria-pressed={filter === value}
                onClick={() => setFilter(value)}
              >
                {label}
              </button>
            ))}
          </div>
        </header>
        <Carousel
          key={filter}
          label="Exemplos ilustrativos"
          className="case-grid"
        >
          {clinicalCases
            .filter(
              (item) => filter === "todos" || item.categories.some((category) => categoryKey(category) === filter),
            )
            .map((item) => (
              <article className="case" key={item.id}>
                <div className="ba">
                  {item.images.map((photo) => (
                    <figure key={photo.label}>
                      {photoButton(photo)}
                      <figcaption>{photo.label}</figcaption>
                    </figure>
                  ))}
                </div>

                <div className="case-body">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
        </Carousel>
      </section>
      <section className="harmony">
        <header className="section-head">
          <h2>{texts.harmonyTitle}</h2>
          <p>{texts.harmonySubtitle}</p>
        </header>
        <Carousel
          label="Harmonização orofacial"
          className="harmony-grid"
        >
          {harmonyPhotos.map((photo) => (
            <figure className="harmony-item" key={photo.id}>
              <div className="harmony-photo">
                {photoButton(photo)}
              </div>

              <figcaption>
                <h3>{photo.title}</h3>
                <p>{photo.description}</p>
              </figcaption>
            </figure>
          ))}
        </Carousel>
        <p className="disclaimer">
          {texts.harmonyDisclaimer}
        </p>
      </section>
      <dialog
        className="modal"
        ref={dialog}
        aria-label="Imagem ampliada"
        onCancel={() => setSelected(null)}
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setSelected(null);
        }}
      >
        <button
          className="modal-close"
          type="button"
          aria-label="Fechar"
          autoFocus
          onClick={() => setSelected(null)}
        >
          ×
        </button>
        {selected && <img src={selected.src} alt={selected.alt} />}
      </dialog>
    </>
  );
}
