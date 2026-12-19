import Link from "next/link";
import { cacheLife } from "next/cache";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { business, navLinks } from "@/data/business";
import { services } from "@/data/services";

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  return (
    <footer className="texture-grain border-t-4 border-gator bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-4">
          <Logo className="h-24" />
          <p className="mt-4 font-display text-2xl font-extrabold italic uppercase text-orange">{business.slogan}</p>
          <p className="mt-2 max-w-xs text-sm text-white/70">
            Dump trailer rentals, junk removal, demolition, and cleanouts across Southeast Louisiana.
          </p>
          <ul className="mt-6 space-y-3 text-sm">
            <li>
              <a href={business.phoneHref} className="inline-flex items-center gap-3 font-semibold hover:text-orange">
                <Phone className="size-5 text-gator" aria-hidden /> {business.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={business.emailHref} className="inline-flex items-center gap-3 break-all font-semibold hover:text-orange">
                <Mail className="size-5 shrink-0 text-gator" aria-hidden /> {business.email}
              </a>
            </li>
            <li className="inline-flex items-center gap-3 font-semibold">
              <MapPin className="size-5 text-gator" aria-hidden /> Serving {business.serviceAreaShort}
            </li>
          </ul>
        </div>

        <nav aria-label="Footer quick links" className="lg:col-span-2">
          <h2 className="font-display text-xl font-extrabold italic uppercase">Quick Links</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-white/75">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-orange">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Footer services" className="lg:col-span-3">
          <h2 className="font-display text-xl font-extrabold italic uppercase">Services</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-white/75">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services#${s.slug}`} className="hover:text-orange">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-2 lg:col-span-3">
          <h2 className="font-display text-xl font-extrabold italic uppercase">Got Junk?</h2>
          <p className="mt-4 text-sm text-white/75">
            Tell us what you need hauled, removed, or cleaned up. We will get back to you to discuss your project.
          </p>
          <Link href="/get-a-quote" className="btn btn-primary mt-5">
            Get a Free Quote <ArrowRight className="size-5" aria-hidden />
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-xs text-white/60 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>
            &copy; <CopyrightYear /> {business.name}. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
