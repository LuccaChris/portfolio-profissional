
import type { SiteTexts } from "@/lib/site-texts";
type FooterProps = {
  texts: SiteTexts;
};

export default function Footer({
  texts,
}: FooterProps) {
  return (
    <>
      <footer className="site-footer">
        <a className="brand" href="#inicio">
          <span className="brand-mark">PP</span>
          <span className="brand-text">
            <strong>{texts.brand}</strong>
            <small>
              {texts.brandSubtitle.split("\n").map((line, i) => <span key={i}>{line}<br /></span>)}
            </small>
          </span>
        </a>

        <p className="footer-line">{texts.footerQuote}</p>

        <div className="footer-social">
          <a href="#contato">Simulação</a>
          <a href="./admin/">Painel de exemplo</a>
          <span>{texts.footerSocialLabel}</span>
        </div>

        <p className="script footer-script">
          {texts.footerScript}
        </p>
      </footer>

      <p className="legal">
        {texts.footerLegal}
      </p>
    </>
  );
}
