"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, Phone, X } from "lucide-react";
import { Logo } from "./Logo";
import { business, navLinks } from "@/data/business";
import { services } from "@/data/services";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState(false);
  const [mobileServices, setMobileServices] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Close menus on route change.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
    setDropdown(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (open) {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
      setDropdown(false);
    };
    const onClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) setDropdown(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 bg-ink text-white transition-shadow duration-300 ${scrolled ? "shadow-[0_6px_24px_rgba(0,0,0,0.45)]" : ""}`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-24 lg:px-8">
        <Logo className="h-16 sm:h-[4.5rem] lg:h-[5.5rem]" priority />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1 xl:gap-3">
            {navLinks.map((link) => {
              const active = isActive(pathname, link.href);
              const base = `relative px-3 py-2 font-display text-lg font-bold uppercase tracking-wide transition-colors hover:text-orange after:absolute after:inset-x-3 after:-bottom-0.5 after:h-[3px] after:bg-orange after:transition-transform after:duration-300 ${active ? "text-white after:scale-x-100" : "text-white/90 after:scale-x-0 hover:after:scale-x-100"}`;
              if ("hasDropdown" in link) {
                return (
                  <li
                    key={link.href}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={() => setDropdown(true)}
                    onMouseLeave={() => setDropdown(false)}
                  >
                    <div className="flex items-center">
                      <Link href={link.href} className={base} aria-current={active ? "page" : undefined}>
                        {link.label}
                      </Link>
                      <button
                        type="button"
                        className="-ml-2 p-1.5 text-white/90 hover:text-orange"
                        aria-label="Show services menu"
                        aria-expanded={dropdown}
                        aria-controls="services-menu"
                        onClick={() => setDropdown((v) => !v)}
                      >
                        <ChevronDown className={`size-4 transition-transform ${dropdown ? "rotate-180" : ""}`} aria-hidden />
                      </button>
                    </div>
                    <AnimatePresence>
                      {dropdown && (
                        <m.ul
                          id="services-menu"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.18 }}
                          className="absolute left-0 top-full w-72 border-t-4 border-orange bg-charcoal py-2 shadow-2xl"
                        >
                          {services.map((s) => (
                            <li key={s.slug}>
                              <Link
                                href={`/services#${s.slug}`}
                                className="flex items-center justify-between px-5 py-2.5 text-sm font-semibold text-white/90 transition-colors hover:bg-ink hover:text-orange focus-visible:bg-ink focus-visible:text-orange"
                                onClick={() => setDropdown(false)}
                              >
                                {s.title}
                                <ArrowRight className="size-4 text-orange" aria-hidden />
                              </Link>
                            </li>
                          ))}
                        </m.ul>
                      )}
                    </AnimatePresence>
                  </li>
                );
              }
              return (
                <li key={link.href}>
                  <Link href={link.href} className={base} aria-current={active ? "page" : undefined}>
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <span className="h-10 w-px bg-white/25" aria-hidden />
          <Link href="/get-a-quote" className="btn btn-primary">
            Book Now <ArrowRight className="size-5" aria-hidden />
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={business.phoneHref}
            className="grid size-11 place-items-center text-orange"
            aria-label={`Call ${business.phoneDisplay}`}
          >
            <Phone className="size-5" aria-hidden />
          </a>
          <button
            ref={menuButtonRef}
            type="button"
            className="grid size-11 place-items-center border-2 border-white/20 text-white"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="absolute inset-x-0 top-full h-[calc(100dvh-5rem)] overflow-y-auto border-t-4 border-orange bg-ink px-4 pb-10 pt-4 sm:px-6 lg:hidden"
          >
            <ul className="divide-y divide-white/10">
              {navLinks.map((link) => {
                const active = isActive(pathname, link.href);
                const cls = `block py-4 font-display text-2xl font-extrabold italic uppercase ${active ? "text-orange" : "text-white"}`;
                if ("hasDropdown" in link) {
                  return (
                    <li key={link.href}>
                      <div className="flex items-center justify-between">
                        <Link href={link.href} className={cls} aria-current={active ? "page" : undefined}>
                          {link.label}
                        </Link>
                        <button
                          type="button"
                          className="grid size-11 place-items-center text-white"
                          aria-label="Toggle services list"
                          aria-expanded={mobileServices}
                          onClick={() => setMobileServices((v) => !v)}
                        >
                          <ChevronDown className={`size-6 transition-transform ${mobileServices ? "rotate-180" : ""}`} aria-hidden />
                        </button>
                      </div>
                      {mobileServices && (
                        <ul className="mb-3 space-y-1 border-l-2 border-orange pl-4">
                          {services.map((s) => (
                            <li key={s.slug}>
                              <Link
                                href={`/services#${s.slug}`}
                                className="block py-2 text-base font-medium text-white/85 hover:text-orange"
                                onClick={() => setOpen(false)}
                              >
                                {s.title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  );
                }
                return (
                  <li key={link.href}>
                    <Link href={link.href} className={cls} aria-current={active ? "page" : undefined}>
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="mt-6 grid gap-3">
              <Link href="/get-a-quote" className="btn btn-primary w-full">
                Book Now <ArrowRight className="size-5" aria-hidden />
              </Link>
              <a href={business.phoneHref} className="btn btn-outline w-full">
                <Phone className="size-5" aria-hidden /> {business.phoneShort}
              </a>
            </div>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
