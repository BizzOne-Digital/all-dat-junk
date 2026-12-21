import type { Metadata } from "next";
import { AboutPreview, BenefitsStrip, HomeHero, ServicesGrid } from "@/components/home/HomeSections";
import { CtaBanner, HowItWorks, ServiceAreaSection, WhyChooseUs } from "@/components/shared/sections";
import { GatorGallery, WeRemoveSection } from "@/components/shared/BrandSections";

export const metadata: Metadata = {
  title: { absolute: "All Dat Junk | Junk Removal & Dump Trailer Rentals in Southeast Louisiana" },
  description:
    "Junk removal, dump trailer rentals, demolition, and property cleanouts across Southeast Louisiana, the Northshore, and the Southshore. Book online with All Dat Junk.",
  alternates: { canonical: "/" },
  openGraph: { url: "/", title: "All Dat Junk | We Take Your Crap Seriously" },
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <BenefitsStrip />
      <ServicesGrid />
      <WeRemoveSection />
      <AboutPreview />
      <WhyChooseUs />
      <HowItWorks />
      <GatorGallery />
      <ServiceAreaSection />
      <CtaBanner />
    </>
  );
}
