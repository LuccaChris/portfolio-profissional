export type Photo = { src: string; alt: string; label: string };
export type Testimonial = {
  id: string;
  quote: string;
  author: string;
  image?: string;
};
export type ClinicalCase = {
  id: string;
  title: string;
  description: string;
  categories: string[];
  images: Photo[];
};
export type HarmonyPhoto = {
  id: string;
  title: string;
  description: string;
  src: string;
  alt: string;
};

export type AboutContent = {
  title: string;
  paragraphs: string[];
  education: string;
  practice: string;
  location: string;
};
export type Treatment = { id: string; icon: string; title: string; description: string };
export type SectionHeading = { title: string; subtitle: string };
import type { SiteTexts } from "./site-texts";
export type Content = {
  siteTexts: SiteTexts;
  version: number;
  heroPhoto: string;
  about: AboutContent;
  treatments: Treatment[];
  resultsHeading: SectionHeading;
  clinicalCases: ClinicalCase[];
  harmonyPhotos: HarmonyPhoto[];
  testimonials: Testimonial[];
};
