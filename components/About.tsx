import type { SiteTexts } from "@/lib/site-texts";
import type { AboutContent } from "@/lib/types";

type AboutProps = {
  about: AboutContent;
  texts: SiteTexts;
};

export default function About({ about, texts }: AboutProps) {
  return (
    <section className="about" id="sobre">
      <div className="about-copy">
        <h2>{about.title}</h2>

        {about.paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}

        <dl className="about-facts">
          <div>
            <dt>{texts.aboutEducationLabel}</dt>
            <dd>{about.education}</dd>
          </div>

          <div>
            <dt>{texts.aboutPracticeLabel}</dt>
            <dd>{about.practice}</dd>
          </div>

          <div>
            <dt>{texts.aboutLocationLabel}</dt>
            <dd>{about.location}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
