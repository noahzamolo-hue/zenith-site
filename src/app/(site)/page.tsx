import type { Metadata } from 'next'
import Hero from "@/components/home/Hero";

export const metadata: Metadata = {
  title: { absolute: 'Commercial & Medical Cleaning Adelaide | Zenith Facility Management' },
  description: "Adelaide cleaning company for medical clinics, offices, childcare, schools, gyms and more, cleaned to healthcare standards. Photo-checked cleans and a fixed monthly price.",
  alternates: { canonical: 'https://zenithfacilitymanagement.com.au' },
  openGraph: {
    title: 'Zenith Facility Management | Commercial & Medical Cleaning Adelaide',
    description: 'Adelaide commercial cleaning done to healthcare standards. Photo-checked cleans, same team, fixed monthly price.',
    url: 'https://zenithfacilitymanagement.com.au',
    images: [{ url: '/logo.png', width: 96, height: 105, alt: 'Zenith Facility Management' }],
  },
}
import TrustStrip from "@/components/home/TrustStrip";
import ProblemSection from "@/components/home/ProblemSection";
import Comparison from "@/components/home/Comparison";
import ComplianceProcess from "@/components/home/ComplianceProcess";
import SectorTiles from "@/components/home/SectorTiles";
import FAQ from "@/components/home/FAQ";
import EnquirySection from "@/components/contact/EnquirySection";
import ClinicTypesGrid from "@/components/home/ClinicTypesGrid";
import { homeFaqs as faqs } from "@/lib/faqs";

export default function HomePage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Hero />
      <TrustStrip />
      <SectorTiles />
      <ProblemSection />
      <Comparison />
      <ClinicTypesGrid />
      <ComplianceProcess />
      <FAQ />
      <EnquirySection
        heading="Ready for a cleaner you can check on?"
        intro="Book a free 30-minute walkthrough. We look at every room and send a written scope and a fixed monthly price."
        source="home"
      />
    </>
  );
}
