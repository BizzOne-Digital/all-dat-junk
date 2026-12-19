import type { Metadata } from "next";
import Image from "next/image";
import { Check, Home, Store, Wrench } from "lucide-react";
import { CtaBanner, PageHero, SectionHeading, ServiceAreaSection, WhyChooseUs } from "@/components/shared/sections";
import { Reveal } from "@/components/shared/Reveal";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "All Dat Junk is a locally owned junk removal and dump trailer rental business serving Louisiana’s Northshore, Southshore, and surrounding Southeast Louisiana areas.",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about", title: "About All Dat Junk" },
};

const commitments = [
  { icon: Home, title: "Convenient", text: "Trailers dropped where you need them and junk hauled when you are ready, with clear communication from request to pickup." },
  { icon: Store, title: "Affordable", text: "Every project is quoted on its real scope, so homeowners and businesses only pay for what the job needs." },
  { icon: Wrench, title: "Reliable", text: "We show up ready to work, handle the heavy lifting, and leave your space clear." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About"
        accent="All Dat Junk"
        subtitle="Your Junk Is Our Business."
        image="/images/about-hero-structure-teardown.webp"
        imageAlt="Worker on a residential tear-down site with a dump trailer and skid steer"
      />

      <section className="bg-offwhite py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <SectionHeading eyebrow="Who We Are" title="Your Junk Is" accent="Our Business." />
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-charcoal/85">
              <p>
                From dump trailer rentals to full-service junk removal, All Dat Junk makes getting rid of unwanted
                stuff easy, affordable, and hassle-free.
              </p>
              <p>
                Whether you’re cleaning out the garage, tackling a renovation, clearing a property, or just tired of
                looking at all that junk, we’ve got the trailer, the muscle, and the solution.
              </p>
              <p className="font-display text-3xl font-extrabold italic uppercase text-orange">You fill it, we haul it!</p>
              <p className="flex items-start gap-3 font-semibold text-ink">
                <Check className="mt-1 size-5 shrink-0 text-gator" strokeWidth={3} aria-hidden />
                Serving Louisiana’s Northshore, Southshore, and surrounding areas.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="relative">
            <div className="absolute -bottom-4 -right-4 hidden size-full border-4 border-orange sm:block" aria-hidden />
            <div className="relative aspect-[16/11] overflow-hidden">
              <Image
                src="/images/about-section-dump-trailer-unloading.webp"
                alt="Worker loading an old cabinet into a dump trailer"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="texture-grain bg-ink py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Mission"
            title="Cleanup Made"
            accent="Simple."
            intro="Our mission is to give residential and commercial customers across Southeast Louisiana a convenient, affordable, and reliable way to clean up, clear out, and get rid of unwanted stuff, without the stress of doing it alone."
            dark
          />
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {commitments.map((c, i) => (
              <Reveal as="li" key={c.title} delay={i * 0.08}>
                <div className="h-full border-l-4 border-orange bg-charcoal p-7">
                  <c.icon className="size-9 text-gator" aria-hidden />
                  <h3 className="mt-4 font-display text-3xl font-extrabold italic uppercase">{c.title}</h3>
                  <p className="mt-2 text-white/75">{c.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <WhyChooseUs />
      <ServiceAreaSection />
      <CtaBanner title="Got Junk? Let’s Talk." text="Request your free quote and we will get back to you to discuss your project." />
    </>
  );
}
