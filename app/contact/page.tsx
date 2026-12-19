import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { PageHero, ServiceAreaSection } from "@/components/shared/sections";
import { ContactForm } from "@/components/forms/ContactForm";
import { business } from "@/data/business";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact All Dat Junk for junk removal, dump trailer rentals, and demolition in Southeast Louisiana. Call (985) 205-7201 or send us a message online.",
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact", title: "Contact All Dat Junk" },
};

const contactItems = [
  { icon: Phone, label: "Phone", value: business.phoneDisplay, href: business.phoneHref },
  { icon: Mail, label: "Email", value: business.email, href: business.emailHref },
  { icon: MapPin, label: "Service Area", value: "Southeast Louisiana" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact"
        accent="Us"
        subtitle="Questions about a project, a trailer rental, or what we haul? Send us a message and our team will get back to you."
        image="/images/contact-hero-trailers.webp"
        imageAlt="Black dump trailers parked and ready for rental under oak trees"
      />

      <section className="bg-offwhite py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <h2 className="heading-display text-5xl text-ink">
              Get In <span className="text-orange">Touch</span>
            </h2>
            <p className="mt-4 text-lg text-charcoal/80">
              Reach out by phone or email, or use the form. For pricing on a specific job, the quote form is the
              fastest way to get started.
            </p>
            <ul className="mt-8 space-y-4">
              {contactItems.map((c) => {
                const inner = (
                  <>
                    <span className="grid size-12 shrink-0 place-items-center bg-ink text-orange">
                      <c.icon className="size-6" aria-hidden />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-bold uppercase tracking-widest text-charcoal/60">{c.label}</span>
                      <span className="block break-all text-lg font-bold text-ink">{c.value}</span>
                    </span>
                  </>
                );
                return (
                  <li key={c.label}>
                    {c.href ? (
                      <a href={c.href} className="flex items-center gap-4 border-l-4 border-gator bg-white p-4 shadow-sm transition-colors hover:border-orange">
                        {inner}
                      </a>
                    ) : (
                      <div className="flex items-center gap-4 border-l-4 border-gator bg-white p-4 shadow-sm">{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>
            <Link href="/get-a-quote" className="btn btn-primary mt-8">
              Get a Free Quote <ArrowRight className="size-5" aria-hidden />
            </Link>
          </div>

          <div className="border-t-[6px] border-orange bg-white p-5 shadow-xl sm:p-8 lg:col-span-7 lg:p-10">
            <h2 className="heading-display text-4xl text-ink sm:text-5xl">Send a Message</h2>
            <p className="mt-2 text-charcoal/75">
              Fields marked <span className="font-bold text-orange-dark">*</span> are required.
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <ServiceAreaSection />
    </>
  );
}
