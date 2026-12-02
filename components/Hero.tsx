import type { SiteTexts } from "@/lib/site-texts";
export default function Hero({
  texts,
  heroPhoto,
}: {
  heroPhoto: string;
  texts: SiteTexts;
}) {
  return (
    <>
      <section className="hero" id="inicio">
        <div className="hero-copy">
          <h1>{texts.heroTitle}</h1>

          <hr className="rule" />

          <p className="lead">
            {texts.heroSubtitle}
          </p>

          <div className="actions">
            <a
              className="btn btn-solid"
              href="#contato"
            >
              <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20 12a8 8 0 0 1-11.9 7L4 20l1.1-4A8 8 0 1 1 20 12Z" />
                <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5.6 0 1-.5 1-1l-1.4-.7-1 .8a5 5 0 0 1-2.2-2.2l.8-1L11 9.5c-.5 0-1 .4-1 1" />
              </svg>
              Simular avaliação
            </a>

            <a className="btn btn-ghost" href="#tratamentos">
              Conheça os tratamentos
            </a>
          </div>

          <ul className="trust">
            <li>
              <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 4h10l4 5-9 11L3 9l4-5Z" />
                <path d="M3 9h18M9 4l3 16 3-16" />
              </svg>
              <span>
                {texts.heroTrust1}
              </span>
            </li>
            <li>
              <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3Z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
              <span>
                {texts.heroTrust2}
              </span>
            </li>
            <li>
              <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 20s-7-4.4-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.6-7 9-7 9Z" />
              </svg>
              <span>
                {texts.heroTrust3}
              </span>
            </li>
          </ul>
        </div>

        <div className="hero-visual">
          <img
            className="hero-photo"
            src={heroPhoto}
            alt="Ilustração de uma profissional fictícia, sem referência a pessoa real"
          />

          <p className="script hero-script">
            {texts.heroScript}
          </p>

          <aside className="hero-card">
            <strong>{texts.heroCardName}</strong>
            <small>
              {texts.heroCardSubtitle.split("\n").map((line, i) => <span key={i}>{line}<br /></span>)}
            </small>
            <blockquote>
              {texts.heroCardQuote}
            </blockquote>
          </aside>
        </div>
      </section>
    </>
  );
}
