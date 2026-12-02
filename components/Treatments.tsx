import type { SiteTexts } from "@/lib/site-texts";
import type { Treatment } from "@/lib/types";
import { TreatmentIcon } from "@/components/TreatmentIcon";
export default function Treatments({ treatments, texts }: { treatments: Treatment[]; texts: SiteTexts }) {
  return (
    <section className="treatments" id="tratamentos">
      <header className="section-head center">
        <h2>{texts.treatmentsTitle}</h2>
        <p>{texts.treatmentsSubtitle}</p>
      </header>
      <div className="treatment-grid">
        {treatments.map((item) => (
          <article className="treatment" key={item.id}>
            <TreatmentIcon name={item.icon} />
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
