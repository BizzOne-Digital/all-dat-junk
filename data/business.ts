export const business = {
  name: "All Dat Junk",
  legalName: "All Dat Junk LLC",
  slogan: "We Take Your Crap Seriously.",
  tagline: "You Fill It, We Haul It!",
  phoneDisplay: "+1 (985) 205-7201",
  phoneShort: "(985) 205-7201",
  phoneHref: "tel:+19852057201",
  email: "alldatjunkllc@gmail.com",
  emailHref: "mailto:alldatjunkllc@gmail.com",
  domain: "alldatjunkla.com",
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || "https://alldatjunkla.com").replace(/\/$/, ""),
  serviceAreaShort: "Southeast Louisiana",
  serviceAreas: [
    "Louisiana’s Northshore",
    "Louisiana’s Southshore",
    "Surrounding Southeast Louisiana communities",
  ],
  logo: {
    src: "/logo/all-dat-junk-logo.png",
    width: 960,
    height: 673,
    alt: "All Dat Junk logo",
  },
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services", hasDropdown: true },
  { href: "/book-online", label: "Book Online" },
  { href: "/contact", label: "Contact" },
] as const;

export const whyChooseUs = [
  { icon: "handshake", title: "Reliable and Friendly Service", text: "Clear communication and a crew that shows up ready to work." },
  { icon: "badgeDollar", title: "Affordable and Competitive Pricing", text: "Custom quotes based on your actual project, with no guesswork." },
  { icon: "building", title: "Residential and Commercial Services", text: "Homes, rentals, businesses, and job sites across the region." },
  { icon: "truck", title: "Convenient Dump Trailer Rentals", text: "Get a trailer on-site, fill it at your pace, and we haul it off." },
  { icon: "trash", title: "Hassle-Free Junk Removal", text: "Point to it and we load it. No heavy lifting on your end." },
  { icon: "mapPin", title: "Locally Owned and Operated", text: "A Southeast Louisiana business serving our own neighbors." },
] as const;
