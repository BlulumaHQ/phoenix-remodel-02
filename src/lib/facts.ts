// Every fact on this site comes from the client's earlier previews (legacy branch of this repo and of
// phoenix-remodel-02), which were taken from phoenixremodel.net. Nothing here is invented:
// no reviews, no project counts, no prices. Photos come from the old previews and are illustrative,
// never captioned as a named client project or as the client's staff.

export const FACTS = {
  name: "Phoenix Remodel",
  legalish: "Phoenix Remodeling Commercial Contractors",
  tagline: "Commercial and Residential Contractors",
  phone: "(602) 975-2870",
  phoneHref: "tel:+16029752870",
  email: "sales@phoenixremodel.net",
  street: "11811 N Tatum Blvd, Suite 3031",
  city: "Phoenix, AZ 85028",
  maps: "https://maps.google.com/?q=11811+N+Tatum+Blvd+Suite+3031+Phoenix+AZ+85028",
  years: 40, // "over 40 years construction and remodeling experience"
  kb2: 6, // KB2 licensing for build-outs and remodeling projects up to $6 million
};

export const PROOF = [
  { k: "40+", l: "Years of construction and remodeling experience" },
  { k: "KB2", l: "Licensed for build-outs and remodels up to $6 million" },
  { k: "B·L·I", l: "Fully bonded, licensed and insured" },
  { k: "AZ", l: "Locally owned and operated" },
];

export type Service = { slug: string; title: string; short: string; items: string[]; img: string; alt: string; href: string };

export const SERVICES: Service[] = [
  {
    slug: "commercial", title: "Commercial Remodels", href: "/commercial-remodel",
    short: "Office remodeling, tenant improvements and design build, managed by one general contractor.",
    items: ["Office remodeling", "Tenant improvements", "Design build", "Bathroom remodeling", "Flooring", "Plumbing and electrical"],
    img: "/images/commercial-office-build-out-phoenix.webp", alt: "Office build-out in progress with desert light coming through the windows",
  },
  {
    slug: "new", title: "New Construction", href: "/new-construction",
    short: "Ground-up commercial construction, from design and permits through final completion.",
    items: ["Office buildings", "Strip malls", "Restaurants", "Custom builds"],
    img: "/images/new-commercial-construction-steel-frame-arizona.webp", alt: "Steel frame of a new commercial building in the Arizona desert",
  },
  {
    slug: "landscape", title: "Landscape Design", href: "/commercial-and-residential-landscaping",
    short: "Commercial and residential landscaping, block and retaining walls, complete exterior transformations.",
    items: ["Commercial landscaping", "Residential landscaping", "Concrete block walls", "Retaining walls"],
    img: "/images/desert-landscape-design-commercial-plaza.webp", alt: "Desert-native planting lit at dusk outside a commercial building",
  },
  {
    slug: "painting", title: "Painting", href: "/painting",
    short: "Interior and exterior commercial painting, drywall repair and professional finishing.",
    items: ["Interior painting", "Exterior painting", "Drywall repair", "Finishing"],
    img: "/images/commercial-interior-painting-crew.webp", alt: "Painting crew finishing a commercial corridor",
  },
  {
    slug: "fencing", title: "Fencing", href: "/commercial-fencing",
    short: "Custom iron, steel and aluminum work, chain link, block walls and lifetime vinyl.",
    items: ["Iron, steel and aluminum", "Chain link", "Block walls", "Lifetime vinyl"],
    img: "/images/commercial-iron-fencing-phoenix.webp", alt: "Black iron fence along a commercial walkway",
  },
  {
    slug: "insulation", title: "Insulation", href: "/insulation",
    short: "Spray foam insulation with the highest possible energy ratings and fire resistance. Quick to install.",
    items: ["Spray foam", "Energy-efficiency ratings", "Fire resistance", "Quick installation"],
    img: "/images/spray-foam-insulation-installer.webp", alt: "Installer spraying foam insulation between wall studs",
  },
];

// Under one roof (legacy: "Creative quality designs, plans, permits and material selections all under one roof").
export const ONE_ROOF = ["Design", "Plans", "Permits", "Materials", "Build"];

export const WHY = [
  "40+ years of construction and remodeling in the Phoenix Metro Area",
  "Fully bonded, licensed and insured, with KB2 licensing for build-outs up to $6 million",
  "Locally owned and operated general contractor with a full range of services",
  "Designs, plans, permits and material selections all under one roof",
];

export const AREAS = [
  "Phoenix", "Scottsdale", "Tempe", "Glendale", "Peoria", "Avondale", "Surprise", "Paradise Valley", "Mesa",
  "Chandler", "Gilbert", "Anthem", "Cave Creek", "Fountain Hills", "Tucson", "Flagstaff", "Buckeye", "Goodyear",
];

// Menu links point at the old site's paths; those pages are not built yet (FakeLink).
export const NAV = [
  { href: "/commercial-remodel", label: "Services" },
  { href: "/about-us", label: "About" },
  { href: "/service-areas", label: "Areas" },
  { href: "/contact", label: "Contact" },
];

export const PHOTOS = {
  frame: { src: "/images/new-commercial-construction-steel-frame-arizona.webp", alt: "Steel frame of a new commercial building in the Arizona desert" },
  buildout: { src: "/images/commercial-office-build-out-phoenix.webp", alt: "Crew working on an office build-out with desert views" },
  landscape: { src: "/images/desert-landscape-design-commercial-plaza.webp", alt: "Desert landscaping lit at dusk outside a commercial building" },
  site: { src: "/images/commercial-construction-site-phoenix.webp", alt: "Two-storey commercial building under construction at sunrise" },
  office: { src: "/images/finished-office-remodel-phoenix.webp", alt: "Finished open-plan office after a commercial remodel" },
  planning: { src: "/images/general-contractor-plan-review.webp", alt: "Crew reviewing plans on site" },
};
