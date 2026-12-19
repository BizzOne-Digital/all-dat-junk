import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, MapPin, Truck } from "lucide-react";
import { Reveal } from "@/components/shared/Reveal";
import { BrushUnderline } from "@/components/shared/sections";
import { services } from "@/data/services";

/* ---------- Hero ---------- */

export function HomeHero() {
  return (
    <section className="brush-edge-bottom relative isolate overflow-hidden bg-ink">
      <picture>
        <source media="(max-width: 767px)" srcSet="/images/home-hero-dump-trailer-mobile.webp" />
        <img
          src="/images/home-hero-dump-trailer-desktop.webp"
          alt="Pickup truck towing a black dump trailer loaded with old furniture on a Louisiana oak-lined drive"
          width={2400}
          height={1200}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 -z-10 size-full object-cover object-[70%_center] md:object-right"
        />
      </picture>
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/75 to-ink/30 md:bg-gradient-to-r md:from-ink md:via-ink/80 md:to-transparent"
        aria-hidden
      />
      <div className="mx-auto flex min-h-[calc(100svh-5rem)] max-w-7xl items-end px-4 pb-20 pt-24 sm:px-6 md:min-h-[600px] md:items-center lg:min-h-[680px] lg:px-8">
        <div className="max-w-2xl">
          <h1 className="heading-display text-[3.25rem] text-white min-[390px]:text-6xl sm:text-7xl lg:text-8xl">
            <span className="animate-fade-up block">All Dat Junk.</span>
            <span className="animate-fade-up block text-orange [animation-delay:120ms]">
              We Take Your <br className="hidden sm:block" />
              Crap Seriously.
            </span>
          </h1>
          <p className="animate-fade-up mt-6 max-w-lg border-l-4 border-gator pl-4 text-lg font-medium text-white/90 [animation-delay:240ms] sm:text-xl">
            Dump trailer rentals, junk removal, and demolition across Southeast Louisiana.
          </p>
          <div className="animate-fade-up mt-8 flex flex-col gap-3 [animation-delay:360ms] min-[480px]:flex-row">
            <Link href="/get-a-quote" className="btn btn-primary">
              Get a Free Quote <ArrowRight className="size-5" aria-hidden />
            </Link>
            <Link href="/services" className="btn btn-outline">
              View Services <ArrowRight className="size-5" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Orange benefits strip ---------- */

function TrailerIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 28" fill="none" stroke="currentColor" strokeWidth="2.5" className={className} aria-hidden>
      <path d="M4 4h34v14H4z" fill="currentColor" stroke="none" />
      <path d="M38 14h8" strokeLinecap="round" />
      <circle cx="13" cy="22" r="4" fill="#F47721" />
      <circle cx="25" cy="22" r="4" fill="#F47721" />
    </svg>
  );
}

const benefits = [
  { Icon: TrailerIcon, label: "Flexible Rental Options" },
  { Icon: Truck, label: "Reliable Service" },
  { Icon: MapPin, label: "Serving Southeast Louisiana" },
];

export function BenefitsStrip() {
  return (
    <section aria-label="Why customers call us" className="texture-grain bg-orange">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-7 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <p className="heading-display text-4xl text-ink sm:text-5xl lg:shrink-0 lg:whitespace-nowrap lg:text-[2.6rem] xl:text-5xl">You Fill It, We Haul It!</p>
        <ul className="grid gap-4 sm:grid-cols-3 sm:gap-0 sm:divide-x-2 sm:divide-ink/30">
          {benefits.map(({ Icon, label }) => (
            <li key={label} className="flex items-center gap-3 sm:px-5 sm:first:pl-0 sm:last:pr-0">
              <Icon className="h-7 w-9 shrink-0 text-ink" />
              <span className="font-display text-lg font-bold uppercase leading-tight text-ink">{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Service cards ---------- */

export function ServicesGrid() {
  return (
    <section className="texture-grain bg-offwhite py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-center md:gap-10">
          <div className="shrink-0">
            <h2 className="heading-display text-6xl text-ink sm:text-7xl">Our Services</h2>
            <BrushUnderline className="mt-1" />
          </div>
          <span className="hidden h-16 w-0.5 bg-ink/20 md:block" aria-hidden />
          <p className="max-w-xl text-lg text-charcoal/80">
            From dump trailer rentals to full cleanouts and demolition, All Dat Junk makes cleaning up, clearing
            out, and getting rid of unwanted stuff easy and hassle-free.
          </p>
        </Reveal>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {services.map((s, i) => (
            <Reveal
              as="li"
              key={s.slug}
              delay={(i % 4) * 0.06}
              className={i < 4 ? "lg:col-span-3" : "lg:col-span-4"}
            >
              <Link
                href={`/services#${s.slug}`}
                className="group block h-full overflow-hidden border-b-4 border-orange bg-white shadow-[0_2px_10px_rgba(0,0,0,0.08)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-[0_16px_32px_rgba(0,0,0,0.16)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={s.image}
                    alt={s.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-end justify-between gap-3 p-5">
                  <h3 className="font-display text-[1.7rem] font-extrabold italic uppercase leading-[0.95] text-ink">
                    {s.shortTitle[0]}
                    <br />
                    {s.shortTitle[1]}
                  </h3>
                  <ArrowRight
                    className="mb-1 size-6 shrink-0 text-orange transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden
                  />
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- About preview ---------- */

const aboutPoints = [
  "Residential and Commercial Services",
  "Convenient Dump Trailer Rentals",
  "Hassle-Free Junk Removal",
  "Property and Construction Cleanouts",
];

export function AboutPreview() {
  return (
    <section className="grid bg-charcoal lg:grid-cols-2">
      <div className="relative aspect-[16/11] lg:aspect-auto lg:min-h-[560px]">
        <Image
          src="/images/about-section-dump-trailer-unloading.webp"
          alt="All Dat Junk worker loading an old cabinet into a dump trailer"
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="texture-grain px-4 py-16 text-white sm:px-6 lg:px-12 lg:py-20 xl:pr-[max(2rem,calc((100vw-80rem)/2+2rem))]">
        <Reveal>
          <div className="border-l-[6px] border-gator pl-5">
            <h2 className="heading-display text-5xl sm:text-6xl">
              Your Junk Is <br />
              <span className="text-orange">Our Business.</span>
            </h2>
          </div>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-white/85">
            <p>
              From dump trailer rentals to full-service junk removal, All Dat Junk makes getting rid of unwanted
              stuff easy, affordable, and hassle-free.
            </p>
            <p>
              Whether you’re cleaning out the garage, tackling a renovation, clearing a property, or just tired of
              looking at all that junk, we’ve got the trailer, the muscle, and the solution.
            </p>
            <p className="font-display text-2xl font-extrabold italic uppercase text-orange">You fill it, we haul it!</p>
          </div>
          <ul className="mt-6 space-y-3">
            {aboutPoints.map((p) => (
              <li key={p} className="flex items-start gap-3 font-medium">
                <Check className="mt-0.5 size-6 shrink-0 text-gator" strokeWidth={3} aria-hidden /> {p}
              </li>
            ))}
          </ul>
          <Link href="/about" className="btn btn-primary mt-8">
            Learn More <ArrowRight className="size-5" aria-hidden />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
