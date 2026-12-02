import Carousel from "@/components/Carousel";
import type { SiteTexts } from "@/lib/site-texts";
import type { Testimonial } from "@/lib/types";

type TestimonialsProps = {
  testimonials: Testimonial[];
  texts: SiteTexts;
};

export default function Testimonials({
  testimonials,
  texts,
}: TestimonialsProps) {
  if (testimonials.length === 0) return null;

  return (
    <section className="testimonials" id="depoimentos">
      <header className="section-head center">
        <h2>{texts.testimonialsTitle}</h2>
      </header>

      <Carousel label="Depoimentos" className="testimonial-grid" adaptiveHeight>
        {testimonials.map((testimonial) => (
          <blockquote key={testimonial.id}>
            {testimonial.image ? (
              <img
                className="testimonial-image"
                src={testimonial.image}
                alt={`Depoimento de ${testimonial.author}`}
                loading="lazy"
              />
            ) : (
              <p>{testimonial.quote}</p>
            )}
            <cite>{testimonial.author}</cite>
          </blockquote>
        ))}
      </Carousel>
    </section>
  );
}
