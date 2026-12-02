import { demoContent as content } from "@/lib/content";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Treatments from "@/components/Treatments";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <p className="demo-notice">Demonstração fictícia · Não oferece atendimento real</p>
      <Header texts={content.siteTexts} />
      <main>
        <Hero heroPhoto={content.heroPhoto} texts={content.siteTexts} />
        <About about={content.about} texts={content.siteTexts} />
        <Treatments treatments={content.treatments} texts={content.siteTexts} />
        <Gallery
          texts={content.siteTexts}
          heading={content.resultsHeading}
          clinicalCases={content.clinicalCases}
          harmonyPhotos={content.harmonyPhotos}
        />
        <Testimonials testimonials={content.testimonials} texts={content.siteTexts} />
        <Contact texts={content.siteTexts} />
      </main>
      <Footer
        texts={content.siteTexts}
      />
    </>
  );
}
