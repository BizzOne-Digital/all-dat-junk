import Image from "next/image";
import Link from "next/link";
import {
  Armchair,
  ArrowRight,
  Bath,
  Ellipsis,
  HardHat,
  Leaf,
  Monitor,
  Phone,
  Refrigerator,
  Warehouse,
} from "lucide-react";
import { Reveal } from "./Reveal";
import { business } from "@/data/business";

/* ---------- "We Remove" (client flyer) ---------- */

const removeItems = [
  { Icon: Armchair, label: "Furniture Removal" },
  { Icon: Refrigerator, label: "Appliance Removal" },
  { Icon: Leaf, label: "Yard Debris Removal" },
  { Icon: HardHat, label: "Construction Debris Removal" },
  { Icon: Bath, label: "Hot Tub Removal" },
  { Icon: Warehouse, label: "Garage & Shed Cleanout" },
  { Icon: Monitor, label: "Rental & Office Cleanout" },
  { Icon: Ellipsis, label: "And More!" },
];

export function WeRemoveSection() {
  return (
    <section aria-labelledby="we-remove-title" className="texture-grain overflow-hidden bg-ink py-20 text-white lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <Reveal className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none">
          <a
            href="/images/all-dat-junk-we-remove-flyer.webp"
            target="_blank"
            rel="noopener"
            className="group relative block border-4 border-orange shadow-[0_20px_50px_rgba(244,119,33,0.25)] transition-transform duration-300 hover:-rotate-1 hover:scale-[1.02] lg:rotate-[-2deg]"
            aria-label="Open the All Dat Junk 'We Remove' flyer full size"
          >
            <Image
              src="/images/all-dat-junk-we-remove-flyer.webp"
              alt="All Dat Junk flyer: We remove furniture, appliances, yard debris, construction debris, hot tubs, garage and shed cleanouts, rental and office cleanouts, and more. Call 985-205-7201."
              width={923}
              height={1450}
              sizes="(min-width: 1024px) 40vw, 384px"
              className="h-auto w-full"
            />
          </a>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7">
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-gator">If You Can Point to It</p>
          <h2 id="we-remove-title" className="heading-display text-6xl sm:text-7xl">
            We <span className="text-orange">Remove:</span>
          </h2>
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {removeItems.map(({ Icon, label }) => (
              <li key={label} className="group flex flex-col items-center gap-3 text-center">
                <span className="grid size-20 place-items-center rounded-full border-4 border-orange bg-white text-ink transition-transform duration-300 group-hover:-translate-y-1 sm:size-24">
                  <Icon className="size-9 sm:size-11" strokeWidth={2.2} aria-hidden />
                </span>
                <span className="font-display text-lg font-extrabold uppercase leading-tight">{label}</span>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/book-online" className="btn btn-primary">
              Book Online <ArrowRight className="size-5" aria-hidden />
            </Link>
            <a href={business.phoneHref} className="btn btn-outline">
              <Phone className="size-5" aria-hidden /> {business.phoneShort}
            </a>
          </div>
          <p className="mt-4 font-display text-xl font-bold uppercase tracking-wide text-white/70">
            Dump Trailer Rental &amp; Junk Removal
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Gator gallery (client artwork) ---------- */

const gatorTiles = [
  { file: "dump-trailer-rental", label: "Dump Trailer Rental", href: "/services#dump-trailer-rentals" },
  { file: "junk-removal", label: "Junk Removal", href: "/services#junk-removal" },
  { file: "furniture-removal", label: "Furniture Removal", href: "/services#junk-removal" },
  { file: "appliance-removal", label: "Appliance Removal", href: "/services#junk-removal" },
  { file: "demolition", label: "Demolition", href: "/services#demolition-services" },
  { file: "yard-debris-removal", label: "Yard Debris Removal", href: "/services#yard-outdoor-cleanup" },
  { file: "hot-tub-removal", label: "Hot Tub Removal", href: "/services#junk-removal" },
  { file: "garage-shed-cleanout", label: "Garage & Shed Cleanout", href: "/services#property-cleanouts" },
  { file: "rental-office-cleanout", label: "Rental & Office Cleanout", href: "/services#property-cleanouts" },
  { file: "and-more", label: "And More!", href: "/services" },
];

export function GatorGallery() {
  return (
    <section aria-labelledby="gator-title" className="bg-offwhite py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-orange">Kick Back, Louisiana</p>
            <h2 id="gator-title" className="heading-display text-6xl text-ink sm:text-7xl">
              Relax… <span className="text-orange">We’ll Haul It!</span>
            </h2>
            <p className="mt-5 max-w-md text-lg text-charcoal/80">
              Big jobs, small jobs, and everything in between. If it needs to go, our crew has the trailer and the
              muscle to get it gone.
            </p>
            <Link href="/book-online" className="btn btn-primary mt-8">
              Book Online <ArrowRight className="size-5" aria-hidden />
            </Link>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="relative overflow-hidden border-4 border-ink shadow-xl">
              <Image
                src="/images/gator/gator-relax-well-haul-it.webp"
                alt="All Dat Junk gator mascot relaxing in a lawn chair: Relax, we'll haul it!"
                width={640}
                height={440}
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="h-auto w-full"
              />
            </div>
          </Reveal>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
          {gatorTiles.map((t, i) => (
            <Reveal as="li" key={t.file} delay={(i % 5) * 0.05}>
              <Link
                href={t.href}
                className="group block overflow-hidden border-b-4 border-orange bg-ink shadow-md transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <span className="relative block aspect-[16/11] overflow-hidden">
                  <Image
                    src={`/images/gator/gator-${t.file}.webp`}
                    alt={`All Dat Junk gator mascot: ${t.label}`}
                    fill
                    sizes="(min-width: 1024px) 20vw, (min-width: 768px) 33vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </span>
                <span className="sr-only">{t.label}</span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Sticky mobile booking bar ---------- */

export function MobileBookBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t-2 border-orange bg-ink pb-[env(safe-area-inset-bottom)] shadow-[0_-6px_20px_rgba(0,0,0,0.35)] lg:hidden">
      <a
        href={business.phoneHref}
        className="flex min-h-14 items-center justify-center gap-2 font-display text-lg font-extrabold italic uppercase text-white"
      >
        <Phone className="size-5 text-orange" aria-hidden /> Call Now
      </a>
      <Link
        href="/book-online"
        className="flex min-h-14 items-center justify-center gap-2 bg-orange font-display text-lg font-extrabold italic uppercase text-ink"
      >
        Book Online <ArrowRight className="size-5" aria-hidden />
      </Link>
    </div>
  );
}
