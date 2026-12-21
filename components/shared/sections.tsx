import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeDollarSign,
  Building2,
  ClipboardList,
  CalendarCheck,
  Handshake,
  MapPin,
  Trash2,
  Truck,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "./Reveal";
import { business, whyChooseUs } from "@/data/business";

/* ---------- Headings ---------- */

export function BrushUnderline({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 18" preserveAspectRatio="none" className={`h-3 w-56 text-gator ${className}`} aria-hidden>
      <path
        d="M3 12c40-6 92-9 150-8 50 1 96 3 144-1-35 6-80 9-130 9-58 0-110 1-164 4z"
        fill="currentColor"
      />
    </svg>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  accent,
  intro,
  dark = false,
  center = false,
}: {
  eyebrow?: string;
  title: string;
  accent?: string;
  intro?: string;
  dark?: boolean;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow && (
        <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-orange">{eyebrow}</p>
      )}
      <h2 className={`heading-display text-5xl sm:text-6xl ${dark ? "text-white" : "text-ink"}`}>
        {title} {accent && <span className="text-orange">{accent}</span>}
      </h2>
      <BrushUnderline className={`mt-2 ${center ? "mx-auto" : ""}`} />
      {intro && <p className={`mt-5 text-lg leading-relaxed ${dark ? "text-white/80" : "text-charcoal/80"}`}>{intro}</p>}
    </div>
  );
}

/* ---------- Inner page hero ---------- */

export function PageHero({
  title,
  accent,
  subtitle,
  image,
  imageAlt,
}: {
  title: string;
  accent?: string;
  subtitle: string;
  image: string;
  imageAlt: string;
}) {
  return (
    <section className="brush-edge-bottom relative overflow-hidden bg-ink">
      <Image src={image} alt={imageAlt} fill priority sizes="100vw" className="object-cover object-center" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/40" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8 lg:pb-28 lg:pt-24">
        <div className="animate-fade-up max-w-3xl">
          <span className="mb-4 block h-1.5 w-16 bg-gator" aria-hidden />
          <h1 className="heading-display text-5xl text-white sm:text-6xl lg:text-7xl">
            {title} {accent && <span className="text-orange">{accent}</span>}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl">{subtitle}</p>
        </div>
      </div>
    </section>
  );
}

/* ---------- Orange CTA banner ---------- */

export function CtaBanner({
  title = "Ready to Clear the Clutter?",
  text = "Let All Dat Junk take care of your unwanted junk.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="texture-grain bg-orange">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-4 py-12 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8 lg:py-14">
        <Reveal>
          <h2 className="heading-display text-4xl text-ink sm:text-5xl lg:text-6xl">{title}</h2>
          <p className="mt-2 text-lg font-semibold text-ink/85">{text}</p>
        </Reveal>
        <Reveal delay={0.1} className="w-full md:w-auto">
          <Link href="/book-online" className="btn btn-dark w-full px-8 text-xl md:w-auto">
            Book Online <ArrowRight className="size-5" aria-hidden />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Why choose us ---------- */

const iconMap: Record<string, LucideIcon> = {
  handshake: Handshake,
  badgeDollar: BadgeDollarSign,
  building: Building2,
  truck: Truck,
  trash: Trash2,
  mapPin: MapPin,
};

export function WhyChooseUs({ heading = "Why Choose All Dat Junk" }: { heading?: string }) {
  const [first, ...rest] = heading.split(" ");
  return (
    <section className="bg-offwhite py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="The All Dat Junk Difference" title={first} accent={rest.join(" ")} center />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseUs.map((item, i) => {
            const Icon = iconMap[item.icon];
            return (
              <Reveal as="li" key={item.title} delay={(i % 3) * 0.08}>
                <div className="group h-full border-b-4 border-gator bg-white p-7 shadow-sm transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-orange hover:shadow-xl">
                  <span className="grid size-14 place-items-center bg-ink text-gator transition-colors duration-300 group-hover:bg-orange group-hover:text-ink">
                    <Icon className="size-7" aria-hidden />
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-extrabold italic uppercase leading-tight text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-charcoal/75">{item.text}</p>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ---------- How it works ---------- */

const steps = [
  { icon: ClipboardList, title: "Book Online", text: "Pick your service and preferred date, and tell us about your cleanup, removal, or trailer rental." },
  { icon: CalendarCheck, title: "Schedule Your Service", text: "Our team will contact you to confirm your requirements and arrange a suitable date." },
  { icon: Truck, title: "We Haul It Away", text: "Let All Dat Junk handle the hauling, removal, or cleanup." },
];

export function HowItWorks() {
  return (
    <section className="texture-grain bg-charcoal py-20 text-white lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Simple Process" title="How It" accent="Works" dark center />
        <ol className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-6">
          <span className="absolute left-[16.6%] right-[16.6%] top-10 hidden h-0.5 border-t-2 border-dashed border-orange/50 md:block" aria-hidden />
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.12} className="relative text-center">
              <div className="relative mx-auto grid size-20 place-items-center border-4 border-orange bg-ink">
                <s.icon className="size-9 text-orange" aria-hidden />
                <span className="absolute -right-3 -top-3 grid size-8 place-items-center bg-gator font-display text-lg font-extrabold text-ink">
                  {i + 1}
                </span>
              </div>
              <h3 className="mt-6 font-display text-3xl font-extrabold italic uppercase">{s.title}</h3>
              <p className="mx-auto mt-2 max-w-xs text-white/75">{s.text}</p>
            </Reveal>
          ))}
        </ol>
        <div className="mt-14 text-center">
          <Link href="/book-online" className="btn btn-primary">
            Book Online Now <ArrowRight className="size-5" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ---------- Service area ---------- */

export function ServiceAreaSection() {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div className="grid lg:grid-cols-2">
        <div className="relative aspect-[16/9] lg:order-2 lg:aspect-auto lg:min-h-[480px]">
          <Image
            src="/images/service-area-southeast-louisiana.webp"
            alt="Oak-lined residential street with Spanish moss in Southeast Louisiana"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent lg:bg-gradient-to-r lg:from-ink lg:via-ink/20" aria-hidden />
        </div>
        <div className="texture-grain px-4 py-16 sm:px-6 lg:px-12 lg:py-20 xl:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
          <Reveal>
            <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-gator">Service Area</p>
            <h2 className="heading-display text-5xl sm:text-6xl">
              Proudly Serving <span className="text-orange">Southeast Louisiana</span>
            </h2>
            <p className="mt-5 max-w-lg text-lg text-white/80">
              From the Northshore to the Southshore, All Dat Junk brings trailers, muscle, and hauling to homes,
              rentals, businesses, and job sites across the region.
            </p>
            <ul className="mt-6 space-y-3">
              {business.serviceAreas.map((a) => (
                <li key={a} className="flex items-center gap-3 text-lg font-semibold">
                  <MapPin className="size-6 shrink-0 text-orange" aria-hidden /> {a}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-white/60">Not sure if we cover your area? Ask us when you request your quote.</p>
            <Link href="/book-online" className="btn btn-primary mt-8">
              Book Online <ArrowRight className="size-5" aria-hidden />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
