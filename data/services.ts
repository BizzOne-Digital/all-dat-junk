export type Service = {
  slug: string;
  title: string;
  shortTitle: [string, string];
  image: string;
  imageAlt: string;
  summary: string;
  items: string[];
};

export const services: Service[] = [
  {
    slug: "dump-trailer-rentals",
    title: "Dump Trailer Rentals",
    shortTitle: ["Dump Trailer", "Rentals"],
    image: "/images/service-dump-trailer-rentals.webp",
    imageAlt: "Black heavy-duty dump trailer parked on a gravel drive under Louisiana oak trees",
    summary:
      "Need a place to put it all? Our dump trailers are dropped where you need them so you can fill them on your own schedule. When you are done, we haul it away.",
    items: [
      "Residential and Commercial Rentals",
      "Home Cleanouts",
      "Renovation and Construction Projects",
      "You Fill It, We Haul It!",
    ],
  },
  {
    slug: "junk-removal",
    title: "Junk Removal",
    shortTitle: ["Junk", "Removal"],
    image: "/images/service-junk-removal.webp",
    imageAlt: "Old couch, dresser, and household furniture staged for junk removal beside a dump trailer",
    summary:
      "Old furniture, broken appliances, and the clutter you are tired of looking at. Our crew does the lifting, loading, and hauling so you do not have to.",
    items: [
      "Furniture and Appliance Removal",
      "Household Junk and Clutter",
      "Garage and Attic Cleanouts",
      "Mattress and Old Furniture Removal",
      "Hot Tub Removal",
      "General Junk Hauling",
    ],
  },
  {
    slug: "demolition-services",
    title: "Demolition Services",
    shortTitle: ["Demolition", "Services"],
    image: "/images/service-demolition-services.webp",
    imageAlt: "Crew member tearing out old kitchen cabinets during an interior demolition",
    summary:
      "Getting ready to remodel or tear something out? We handle interior and small-structure demolition and clear the debris so your next phase can start.",
    items: [
      "Kitchen and Bathroom Demolition",
      "Cabinet and Countertop Removal",
      "Flooring and Carpet Removal",
      "Deck and Fence Demolition",
      "Shed and Small Structure Demolition",
      "Interior Residential Demolition",
    ],
  },
  {
    slug: "property-cleanouts",
    title: "Property Cleanouts",
    shortTitle: ["Property", "Cleanouts"],
    image: "/images/service-property-cleanouts.webp",
    imageAlt: "Garage full of boxes and old furniture ready for a property cleanout",
    summary:
      "From a single room to an entire property, we clear it out so it is ready to sell, rent, or move into. Ideal for property managers, landlords, and families.",
    items: [
      "Estate Cleanouts",
      "Rental Property Cleanouts",
      "Foreclosure Cleanouts",
      "Move-Out Cleanouts",
      "Eviction Cleanouts",
      "Whole-Home Cleanouts",
      "Office Cleanouts",
      "Garage & Shed Cleanouts",
    ],
  },
  {
    slug: "construction-debris-removal",
    title: "Construction Debris Removal",
    shortTitle: ["Construction", "Debris Removal"],
    image: "/images/service-construction-debris-removal.webp",
    imageAlt: "Pile of drywall and lumber construction debris next to a dump trailer at a renovation",
    summary:
      "Keep your job site clean and moving. We haul drywall, lumber, roofing, and renovation waste for homeowners and contractors.",
    items: [
      "Drywall and Lumber Removal",
      "Roofing Debris Removal",
      "Flooring and Renovation Waste",
      "Contractor Jobsite Cleanup",
      "Remodeling Debris Hauling",
    ],
  },
  {
    slug: "yard-outdoor-cleanup",
    title: "Yard & Outdoor Cleanup",
    shortTitle: ["Yard & Outdoor", "Cleanup"],
    image: "/images/service-yard-outdoor-cleanup.webp",
    imageAlt: "Large pile of brush and tree limbs in a backyard ready for cleanup",
    summary:
      "Storm left a mess? Brush piling up? We clear limbs, yard debris, and outdoor junk so you can get your property back.",
    items: [
      "Brush and Limb Removal",
      "Storm Debris Cleanup",
      "Fence and Yard Debris Removal",
      "General Property Cleanup",
      "Outdoor Junk Removal",
    ],
  },
  {
    slug: "shed-structure-removal",
    title: "Shed & Structure Removal",
    shortTitle: ["Shed &", "Structure Removal"],
    image: "/images/service-shed-structure-removal.webp",
    imageAlt: "Worker tearing down an old wooden shed with a skid steer nearby",
    summary:
      "That old shed or playset taking up space? We tear it down and haul every piece away, leaving the area clear.",
    items: [
      "Old Shed Removal",
      "Playset Removal",
      "Small Outbuilding Removal",
      "Old Outdoor Structure Tear-Downs",
    ],
  },
];

export const serviceSlugs = services.map((s) => s.slug) as [string, ...string[]];

export function getServiceBySlug(slug: string | null | undefined) {
  return services.find((s) => s.slug === slug);
}
