import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, Phone, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/shared/sections";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { FormSkeleton } from "@/components/forms/FormSkeleton";
import { business } from "@/data/business";

export const metadata: Metadata = {
  title: "Get a Free Quote",
  description:
    "Request a free quote for junk removal, dump trailer rental, demolition, or cleanout services in Southeast Louisiana. Tell us about your project and we will be in touch.",
  alternates: { canonical: "/get-a-quote" },
  openGraph: { url: "/get-a-quote", title: "Get a Free Quote | All Dat Junk" },
};

export default function GetAQuotePage() {
  return (
    <>
      <PageHero
        title="Get Your"
        accent="Free Quote"
        subtitle="Tell us what you need hauled, removed, or cleaned up, and our team will get back to you to discuss your requirements."
        image="/images/quote-hero-jobsite-cleanup.webp"
        imageAlt="Dump trailer and lumber at a home renovation job site"
      />

      <section className="bg-offwhite py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="border-t-[6px] border-orange bg-white p-5 shadow-xl sm:p-8 lg:col-span-8 lg:p-10">
            <h2 className="heading-display text-4xl text-ink sm:text-5xl">Request Details</h2>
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
                  "We review your request and project details.",
                  "Our team contacts you to confirm what you need.",
                  "We agree on pricing and a date that works for you.",
                ].map((t, i) => (
                  <li key={t} className="flex gap-3">
                    <span className="grid size-8 shrink-0 place-items-center bg-orange font-display font-extrabold text-ink">{i + 1}</span>
                    <span className="text-white/85">{t}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-6 flex gap-3 border-t border-white/15 pt-5 text-sm text-white/70">
                <ShieldCheck className="size-5 shrink-0 text-gator" aria-hidden />
                Submitting this form is a request, not a confirmed booking. Availability, pricing, and dates are
                confirmed with you directly.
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
