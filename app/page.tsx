import type { Metadata } from "next";
import { AboutPreview, BenefitsStrip, HomeHero, ServicesGrid } from "@/components/home/HomeSections";
import { CtaBanner, HowItWorks, ServiceAreaSection, WhyChooseUs } from "@/components/shared/sections";

export const metadata: Metadata = {
  title: { absolute: "All Dat Junk | Junk Removal & Dump Trailer Rentals in Southeast Louisiana" },
  description:
    "Junk removal, dump trailer rentals, demolition, and property cleanouts across Southeast Louisiana, the Northshore, and the Southshore. Request your free quote from All Dat Junk.",
  alternates: { canonical: "/" },
  openGraph: { url: "/", title: "All Dat Junk | We Take Your Crap Seriously" },
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <BenefitsStrip />
      <ServicesGrid />
      <AboutPreview />
      <WhyChooseUs />
      <HowItWorks />
      <ServiceAreaSection />
      <CtaBanner />
    </>
  );
}
