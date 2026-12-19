import Image from "next/image";
import Link from "next/link";
import { business } from "@/data/business";

/** Renders the client logo file as-is (no recoloring or distortion). */
export function Logo({ className = "", priority = false }: { className?: string; priority?: boolean }) {
  return (
    <Link href="/" aria-label="All Dat Junk home" className={`inline-block shrink-0 ${className}`}>
      <Image
        src={business.logo.src}
        alt={business.logo.alt}
        width={business.logo.width}
        height={business.logo.height}
        priority={priority}
        sizes="(min-width: 1024px) 200px, 160px"
        className="h-full w-auto object-contain"
      />
    </Link>
  );
}
