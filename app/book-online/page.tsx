import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, Phone, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/shared/sections";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { FormSkeleton } from "@/components/forms/FormSkeleton";
import { business } from "@/data/business";

export const metadata: Metadata = {
  title: "Book Online",
  description:
    "Book junk removal, dump trailer rental, demolition, or cleanout services online in Southeast Louisiana. Pick your service and preferred date, and All Dat Junk will confirm with you. Free quotes.",
  alternates: { canonical: "/book-online" },
  openGraph: { url: "/book-online", title: "Book Online | All Dat Junk" },
};

export default function BookOnlinePage() {
  return (
    <>
      <PageHero
        title="Book"
        accent="Online"
        subtitle="Choose your service, pick a preferred date, and tell us what needs to go. Our team will confirm your booking, pricing, and time with you directly. Every quote is free."
        image="/images/quote-hero-jobsite-cleanup.webp"
        imageAlt="Dump trailer and lumber at a home renovation job site"
      />

      <section className="bg-offwhite py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div id="booking-form" className="scroll-mt-28 border-t-[6px] border-orange bg-white p-5 shadow-xl sm:p-8 lg:col-span-8 lg:p-10">
            <h2 className="heading-display text-4xl text-ink sm:text-5xl">Book Your Service</h2>
            <p className="mt-2 text-charcoal/75">
              Fields marked <span className="font-bold text-orange-dark">*</span> are required.
            </p>
            <div className="mt-8">
              <Suspense fallback={<FormSkeleton fields={10} />}>
                <QuoteForm />
              </Suspense>
            </div>
          </div>

          <aside className="space-y-5 lg:col-span-4">
            <div className="texture-grain bg-ink p-7 text-white">
              <h2 className="font-display text-3xl font-extrabold italic uppercase">What Happens Next</h2>
              <ol className="mt-5 space-y-4">
                {[
                  "We receive your booking request and project details.",
                  "Our team contacts you to confirm what you need.",
                  "We lock in your price and date, then haul it away.",
                ].map((t, i) => (
                  <li key={t} className="flex gap-3">
                    <span className="grid size-8 shrink-0 place-items-center bg-orange font-display font-extrabold text-ink">{i + 1}</span>
                    <span className="text-white/85">{t}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-6 flex gap-3 border-t border-white/15 pt-5 text-sm text-white/70">
                <ShieldCheck className="size-5 shrink-0 text-gator" aria-hidden />
                Your booking is confirmed once our team contacts you to agree on availability, pricing, and timing.
              </p>
            </div>
            <div className="border-l-4 border-gator bg-white p-7 shadow-sm">
              <h2 className="font-display text-2xl font-extrabold italic uppercase text-ink">Prefer to Talk?</h2>
              <a href={business.phoneHref} className="mt-4 flex items-center gap-3 text-lg font-bold text-ink hover:text-orange-dark">
                <Phone className="size-5 text-orange" aria-hidden /> {business.phoneDisplay}
              </a>
              <a href={business.emailHref} className="mt-3 flex items-center gap-3 break-all font-semibold text-ink hover:text-orange-dark">
                <Mail className="size-5 shrink-0 text-orange" aria-hidden /> {business.email}
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
