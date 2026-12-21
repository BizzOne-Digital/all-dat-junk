import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { CtaBanner, HowItWorks, PageHero } from "@/components/shared/sections";
import { Reveal } from "@/components/shared/Reveal";
import { JsonLd, servicesJsonLd } from "@/components/shared/JsonLd";
import { WeRemoveSection } from "@/components/shared/BrandSections";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Dump trailer rentals, junk removal, demolition, property cleanouts, construction debris removal, yard cleanup, and shed removal across Southeast Louisiana.",
  alternates: { canonical: "/services" },
  openGraph: { url: "/services", title: "Junk Removal, Demolition & Dump Trailer Services | All Dat Junk" },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={servicesJsonLd()} />
      <PageHero
        title="Our"
        accent="Services"
        subtitle="At All Dat Junk, we take your crap seriously! From dump trailer rentals to junk removal and demolition, we’re here to make cleaning up, clearing out, and getting rid of unwanted stuff easy and hassle-free."
        image="/images/services-hero-dump-trailer.webp"
        imageAlt="Pickup truck and black dump trailer under Louisiana live oaks"
      />

      <nav aria-label="Jump to a service" className="sticky top-20 z-30 border-b border-black/10 bg-white/95 backdrop-blur lg:top-24">
        <ul className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-3 [scrollbar-width:none] sm:px-6 lg:px-8">
          {services.map((s) => (
            <li key={s.slug} className="shrink-0">
              <a
                href={`#${s.slug}`}
                className="block whitespace-nowrap border-2 border-ink/10 px-3 py-1.5 text-sm font-semibold text-ink transition-colors hover:border-orange hover:text-orange"
              >
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="bg-offwhite">
        {services.map((s, i) => {
          const flip = i % 2 === 1;
          return (
            <section
              key={s.slug}
              id={s.slug}
              aria-labelledby={`${s.slug}-title`}
              className={`scroll-mt-40 py-16 lg:py-20 ${flip ? "bg-white" : ""}`}
            >
              <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
                <Reveal className={`relative ${flip ? "lg:order-2" : ""}`}>
                  <div className="relative aspect-[4/3] overflow-hidden border-b-[6px] border-orange shadow-xl">
                    <Image
                      src={s.image}
                      alt={s.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <span className="absolute -top-4 left-4 bg-ink px-3 py-1 font-display text-xl font-extrabold italic text-orange">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </Reveal>
                <Reveal delay={0.08}>
                  <h2 id={`${s.slug}-title`} className="heading-display text-5xl text-ink sm:text-6xl">
                    {s.title}
                  </h2>
                  <span className="mt-3 block h-1.5 w-16 bg-gator" aria-hidden />
                  <p className="mt-5 text-lg leading-relaxed text-charcoal/80">{s.summary}</p>
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {s.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 font-medium text-ink">
                        <Check className="mt-0.5 size-5 shrink-0 text-gator" strokeWidth={3} aria-hidden />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link href={`/book-online?service=${s.slug}`} className="btn btn-primary mt-8">
                    Book Online <ArrowRight className="size-5" aria-hidden />
                    <span className="sr-only"> for {s.title}</span>
                  </Link>
                </Reveal>
              </div>
            </section>
          );
        })}
      </div>

      <WeRemoveSection />
      <HowItWorks />
      <CtaBanner />
    </>
  );
}
