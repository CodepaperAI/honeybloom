// The single source of truth for the site's origin. Canonicals, sitemap.xml,
// robots.txt and every JSON-LD @id/url are derived from this one value.
//
// The fallback must be the LIVE domain. It previously defaulted to the .ca
// domain, which has no DNS record, so with NEXT_PUBLIC_SITE_URL unset in
// production every page shipped a canonical pointing at a host that does not
// resolve — telling Google the real version of each page lived at a dead URL.
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.honeybloombeauty.com";

export const contact = {
  businessName: "Honey Bloom Beauty",
  owner: "Lead Esthetician & Founder",
  email: "honeybloombeauty9@gmail.com",
  phone: "(437) 771-6094",
  phoneHref: "tel:+14377716094",
  whatsAppHref: "https://wa.me/14377716094",
  address: "50 Sussex Gate, unit #102, Mississauga, ON L5B 3Y5",
  shortAddress: "50 Sussex Gate, unit #102",
  city: "Mississauga",
  region: "ON",
  postalCode: "L5B 3Y5",
};

// Google Maps links built from the street address (no API key needed).
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  `${contact.businessName}, ${contact.address}`,
)}`;
export const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(contact.address)}&output=embed`;

// Desktop dropdown and mobile accordion. "Services" is filled in by the layout
// from the landing-page registry (server only), so it is not listed here.
export const aboutNav = [
  { label: "About the studio", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Client stories", href: "/testimonials" },
  { label: "FAQs", href: "/faqs" },
  { label: "Journal", href: "/blog" },
  { label: "Areas we serve", href: "/areas" },
];

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "FAQs", href: "/faqs" },
  { label: "Booking", href: "/booking" },
  { label: "Contact", href: "/contact" },
];

// Photo pool. Every entry has been opened and its alt text describes what it
// actually shows (see src/data/landingPages/images.ts for the full register and
// the DO_NOT_USE list: another studio's before/after, a microblading photo, a
// massage photo and three lash-EXTENSION photos are deliberately not used).
export const stockPhotos = {
  hero: {
    src: "/images/stock-hero-facial.webp",
    alt: "Client in a white robe and towel wrap relaxing with a clay face mask applied",
  },
  // Decorative only (home hero background): shows no treatment. Pexels photo by
  // Marvin Malmis Ponce (Pexels licence, free commercial use), cropped from the
  // left so the face sits right of the headline; re-encoded without metadata.
  closeUp: {
    src: "/images/hero-closed-eyes-smile.jpg",
    alt: "",
    w: 2560,
    h: 2110,
  },
  brow: {
    src: "/images/stock-brow-styling.webp",
    alt: "Eyebrow shaping with tweezers on a reclined client, brow line being cleaned up",
  },
  threading: {
    src: "/images/stock-threading.webp",
    alt: "Facial threading in progress, cotton thread held taut across a reclined client's brow area",
  },
  lashes: {
    src: "/images/lash_lift_purple.jpg",
    alt: "Lash lift in progress with a purple silicone shield and under-eye pads, lashes being combed upward",
  },
  makeup: {
    src: "/images/makeup_service.jpg",
    alt: "Makeup artist applying eye makeup to a bride in traditional South Asian bridal jewellery",
  },
  henna: {
    src: "/images/henna_new.jpg",
    alt: "Detailed bridal mehndi henna covering both hands and forearms, worn with bridal jewellery",
  },
  hennaApplication: {
    src: "/images/stock-henna-application.webp",
    alt: "Henna cone applying a floral design to the back of a hand, artist and client seated together",
  },
  facial: {
    src: "/images/stock-facial-massage.webp",
    alt: "Facial treatment with a warm towel being pressed over a client's cheeks and jaw",
  },
  spa: {
    src: "/images/stock-hero-facial.webp",
    alt: "Client in a white robe and towel wrap relaxing with a clay face mask applied",
  },
  waxing: {
    src: "/images/gallery_waxing.png",
    alt: "Warm amber wax being spread along a client's lower leg with a wooden spatula in a treatment room",
  },
  nufree: {
    src: "/images/nufree_wax.png",
    alt: "Warm amber wax being applied along a client's forearm with a wooden spatula",
  },
  bride: {
    src: "/images/bridal_makeup_gallery.jpg",
    alt: "Finished bridal makeup look with soft glowing skin, defined eyes, tiara and veil",
  },
};

// First-party photos and video of the studio's own treatment room, sent by the
// client 2026-12-01. Registered (with crop notes) in
// src/data/landingPages/images.ts: VERIFIED.studio*. Room only: no clients.
export const studio = {
  room: { src: "/images/studio/studio-treatment-room.jpg", w: 1600, h: 1200, alt: "Honey Bloom's private treatment room: pink treatment bed with a faux-fur throw, white dresser with roll-on wax heaters, a facial machine and LED mask" },
  station: { src: "/images/studio/studio-wax-facial-station.jpg", w: 860, h: 1074, alt: "Treatment station with three roll-on wax heaters, a multi-function hydro-facial machine and an LED face mask under a lit mirror" },
  bedWindow: { src: "/images/studio/studio-bed-window.jpg", w: 1600, h: 1200, alt: "Pink treatment bed with a bolster and green cushion facing the window blinds, adjustable lamp beside it" },
  front: { src: "/images/studio/studio-room-front.jpg", w: 1600, h: 1200, alt: "The treatment room from the doorway: made-up pink bed, white dressers with gold handles, facial equipment and a floor lamp" },
  hello: { src: "/images/studio/studio-hello-beautiful.jpg", w: 1600, h: 1200, alt: "Treatment bed with a pink \"Hello, beautiful\" mat at its foot, lit mirror and facial machines on the dresser" },
  portrait: { src: "/images/studio/studio-room-portrait.jpg", w: 1200, h: 1600, alt: "Pink treatment bed beside a white dresser with wax heaters, an LED face mask and a facial machine, \"Hello, beautiful\" mat on the floor" },
  bedPortrait: { src: "/images/studio/studio-bed-portrait.jpg", w: 1200, h: 1600, alt: "Made-up pink treatment bed under an adjustable LED work lamp, white cabinets alongside" },
  lamp: { src: "/images/studio/studio-led-lamp.jpg", w: 1440, h: 1080, alt: "Treatment bed with a green cushion and an adjustable LED work lamp, glass-front cabinets to the right" },
};

/** Silent looping room tours (audio stripped). Posters are frames from the same clip. */
export const studioVideo = {
  tour: { src: "/videos/studio-tour.mp4", poster: "/videos/studio-tour.jpg", w: 540, h: 960 },
  wide: { src: "/videos/studio-tour-wide.mp4", poster: "/videos/studio-tour-wide.jpg", w: 1024, h: 576 },
};

export const services = [
  {
    title: "Microshading & Ombre Brows",
    text: "Soft powder brow artistry designed around your face shape, natural brow pattern, and preferred finish.",
    icon: "sparkles",
    image: stockPhotos.brow.src,
    imageAlt: stockPhotos.brow.alt,
    bestFor: "Sparse brows, soft definition, daily brow routine reduction",
    time: "Consultation required",
  },
  {
    title: "Lash Lift & Tinting",
    text: "Low-maintenance lash enhancement for lifted, defined lashes without daily curling.",
    icon: "flower",
    image: "/images/lash_lift_purple.jpg",
    imageAlt: "Professional lash lift procedure with protective shield and tinting",
    bestFor: "Natural lashes, no-extension definition, low-maintenance beauty",
    time: "Usually 45-75 minutes",
  },
  {
    title: "Facial Treatments",
    text: "Personalized skincare including hydrating facials, anti-aging care, acne facials, and chemical peels.",
    icon: "heart",
    image: stockPhotos.facial.src,
    imageAlt: stockPhotos.facial.alt,
    bestFor: "Glow maintenance, hydration, texture, acne support",
    time: "Usually 45-75 minutes",
  },
  {
    title: "Nufree Waxing",
    text: "A professional, soy-based, antimicrobial liquid hair removal system that is gentle, clean, and safe for sensitive skin.",
    icon: "check",
    image: "/images/nufree_wax.png",
    imageAlt: "Professional Nufree waxing service",
    bestFor: "Sensitive skin, clean hair removal, long-lasting smoothness",
    time: "Varies by service",
    tag: "Highly Recommended",
    featured: true,
  },
  {
    title: "Waxing, Threading & Henna",
    text: "Precise beauty maintenance for brows, face, body, and custom henna designs.",
    icon: "check",
    image: stockPhotos.threading.src,
    imageAlt: stockPhotos.threading.alt,
    bestFor: "Clean shaping, facial hair removal, event-ready details",
    time: "Varies by service",
  },
  {
    title: "Bridal & Event Makeup",
    text: "Professional makeup application for weddings, parties, and special events, tailored to enhance your features with a flawless, long-lasting finish.",
    icon: "sparkles",
    image: stockPhotos.makeup.src,
    imageAlt: stockPhotos.makeup.alt,
    bestFor: "Weddings, special events, photoshoot-ready glow, party styling",
    time: "Usually 60-90 minutes",
  },
];

export const menuGroups = [
  {
    title: "Permanent Make-Up",
    items: [
      ["Micro Shading", "$300"],
      ["Powder Brows", "$300"],
      ["Ombre Brows", "$300"],
      ["Touch Up", "$200"],
      ["Micro Shading with Touch-Up", "$400"],
    ],
  },
  {
    title: "Facials",
    items: [
      ["Anti-Aging Facial", "$85"],
      ["Hydra Facial", "$120"],
      ["Hydrating Facial", "$90"],
      ["Microdermabrasion", "$90"],
      ["Face Treatment & Up", "$90"],
      ["Acne Facial", "$90"],
      ["Chemical Peel", "$100"],
    ],
  },
  {
    title: "Lash & Tinting",
    items: [
      ["Lash Lift & Tinting", "$85"],
      ["Eyebrows Lamination & Tinting", "$85"],
      ["Eyebrows Tinting", "$10"],
      ["Lash Tinting", "$10"],
    ],
  },
  {
    title: "Threading",
    items: [
      ["Threading", "$10"],
      ["Upper Lips", "$5"],
      ["Chin / Neck", "$6"],
      ["Cheeks", "$6"],
      ["Forehead", "$5"],
      ["Sideburns", "$10"],
      ["Full Face", "$35"],
    ],
  },
  {
    title: "Regular Waxing",
    items: [
      ["Regular Full Body Wax", "$120"],
      ["Full Legs", "$35"],
      ["Full Arms", "$30"],
      ["Underarms", "$15"],
      ["Brazilian", "$45"],
      ["Eyebrows", "$10"],
      ["Full Face", "$40"],
      ["Back", "$35"],
    ],
  },
  {
    title: "Nufree Waxing",
    items: [
      ["Nufree Full Body Wax", "$200"],
      ["Full Legs", "$60"],
      ["Full Arms", "$40"],
      ["Underarms", "$20"],
      ["Brazilian", "$55"],
      ["Eyebrows", "$12"],
      ["Back", "$60"],
    ],
  },
  {
    title: "Henna",
    items: [
      ["Bridal Henna", "$350 & Up"],
      ["Party Henna", "$15 & Up"],
    ],
  },
];

/* ---------------------------------------------------------------------------
   OFFERS: the single source for every offer on the site (offer bar, pop-up,
   /offers, home page, threading page titles, price lists and JSON-LD).
   Switch an offer off with `active: false` and every mention disappears,
   including the "$5" in the threading page's Google title.
   CONFIRM WITH THE CLIENT: end date for the threading offer (set validThrough
   as "YYYY-MM-DD" once known) and whether the two offers can be combined.
   --------------------------------------------------------------------------- */
export const offers = {
  threading: {
    active: true,
    title: "Eyebrow threading for $5",
    item: "Eyebrow threading",
    menuGroup: "Threading",
    menuItem: "Threading",
    price: "$5",
    priceValue: 5,
    badge: "Limited time",
    validThrough: null as string | null,
    terms: "Limited-time price for eyebrow threading. Other threading areas stay at their usual menu prices.",
  },
  firstVisit: {
    active: true,
    title: "10% off your first visit",
    percent: 10,
    badge: "New clients",
    terms: "For first-time clients on any service. Mention the offer when you book. Cannot be combined with other offers.",
  },
};

/** The regular (menu) price of the item the threading offer applies to. */
export const threadingRegular = (): string => menuPrice(offers.threading.menuGroup, offers.threading.menuItem);

/** Offer price for a menu line, if an active offer applies to it. */
export function offerFor(group: string, item: string): { price: string; was: string; badge: string } | null {
  const t = offers.threading;
  if (t.active && group === t.menuGroup && item === t.menuItem) return { price: t.price, was: menuPrice(group, item), badge: t.badge };
  return null;
}

/** Price for one menu line, read from menuGroups so every page shows the same figure. */
export function menuPrice(group: string, item: string): string {
  const found = menuGroups.find((g) => g.title === group)?.items.find(([name]) => name === item);
  if (!found) throw new Error(`menuPrice: "${item}" is not in the "${group}" menu group`);
  return found[1];
}

/** Lowest numeric price in a menu group, e.g. "From $5". */
export function fromPrice(group: string): string {
  const values = (menuGroups.find((g) => g.title === group)?.items ?? [])
    .map(([, price]) => Number.parseFloat(price.replace(/[^0-9.]/g, "")))
    .filter((n) => Number.isFinite(n));
  return values.length ? `From $${Math.min(...values)}` : "";
}

/** Card price for each service in `services`, keyed by title. */
export const servicePrice: Record<string, string> = {
  "Microshading & Ombre Brows": menuPrice("Permanent Make-Up", "Micro Shading"),
  "Lash Lift & Tinting": menuPrice("Lash & Tinting", "Lash Lift & Tinting"),
  "Facial Treatments": fromPrice("Facials"),
  "Nufree Waxing": fromPrice("Nufree Waxing"),
  "Waxing, Threading & Henna": fromPrice("Threading"),
  "Bridal & Event Makeup": "By consultation",
};

/** Menu facts for the stats panel, counted from the menu itself. */
export const menuStats = {
  treatments: menuGroups.reduce((sum, g) => sum + g.items.length, 0),
  groups: menuGroups.length,
  lowest: Math.min(
    ...menuGroups.flatMap((g) => g.items.map(([, p]) => Number.parseFloat(p.replace(/[^0-9.]/g, "")))).filter(Number.isFinite),
  ),
};

export const bookingSteps = [
  "Choose your brow, lash, facial, waxing, threading, tinting, or henna service.",
  "WhatsApp, call, or email Honey Bloom Beauty to request an appointment time.",
  "Arrive for a personalized consultation before your treatment begins.",
];

export const appointmentNotes = [
  {
    title: "Before your visit",
    text: "Arrive with clean skin around the treatment area when possible. For brows, bring reference photos if you have a preferred shape or finish.",
  },
  {
    title: "Consultation first",
    text: "Brow, facial, tinting, and henna services are matched to your goals, skin type, comfort level, and maintenance routine.",
  },
  {
    title: "Aftercare matters",
    text: "You will receive simple aftercare guidance for your treatment so results settle cleanly and last as intended.",
  },
];

export const faqs = [
  ...(offers.threading.active || offers.firstVisit.active
    ? [
        {
          question: "Are there any offers right now?",
          answer: [
            offers.threading.active &&
              `For a limited time, eyebrow threading is ${offers.threading.price} instead of ${threadingRegular()}.`,
            offers.firstVisit.active &&
              `First-time clients get ${offers.firstVisit.percent}% off their first visit; mention it when you book.`,
            offers.firstVisit.active && offers.firstVisit.terms.includes("combined") && "Offers cannot be combined.",
          ]
            .filter(Boolean)
            .join(" "),
        },
      ]
    : []),
  {
    question: "Do I need a consultation before microshading or ombre brows?",
    answer:
      "Yes. A consultation helps confirm your brow goals, skin type, shape preference, and aftercare needs before permanent make-up services.",
  },
  {
    question: "How do I book an appointment?",
    answer: "Appointments can be requested by WhatsApp or phone at (437) 771-6094, or by email at honeybloombeauty9@gmail.com.",
  },
  {
    question: "Which services are available at Honey Bloom Beauty?",
    answer:
      "Services include microshading, ombre brows, lash lifts, facials, waxing, threading, eyebrow tinting, lash tinting, henna, brow shaping, and beauty consultations.",
  },
  {
    question: "Are prices fixed for henna and facial services?",
    answer:
      "Some services vary by design, skin goals, or treatment needs. Bridal henna, basic henna, and select treatments are confirmed during booking or consultation.",
  },
  {
    question: "Where is Honey Bloom Beauty located?",
    answer:
      "We are located at Honey Bloom Beauty, 50 Sussex Gate, unit #102, Mississauga, ON L5B 3Y5. Please call before visiting to confirm appointment availability.",
  },
];

export const promises = [
  {
    title: "Personalized consultations",
    text: "Treatments begin with a conversation about your goals, comfort, and desired finish.",
  },
  {
    title: "Detail-focused results",
    text: "Brows, lashes, skin, and hair removal services are shaped around precision and clean presentation.",
  },
  {
    title: "Welcoming salon care",
    text: "The experience is built around professional service, comfort, and confidence.",
  },
];

/**
 * Client reviews, rendered by TestimonialsGrid (same card design as Adornn Brow Bar).
 *
 * The six below came with the original site and have no recorded source, so
 * they show WITHOUT a Google/Facebook logo or date. To add real reviews, copy
 * them word for word from the Google Business Profile or Facebook page and set:
 *   source: "google" | "facebook"   (shows the logo; the section badge switches to it)
 *   rating: 1-5                     (required for Google)
 *   date: "YYYY-MM"                 (shown as e.g. "Aug 2026")
 *   highlight: phrase(s) copied EXACTLY from text (marked in gold)
 *   featured: true                  (the large card; otherwise the first one)
 * Never write or paraphrase a review. TestimonialsGrid throws on a highlight
 * that is not in the text, a bad date or a missing Google rating.
 */
export type Testimonial = {
  name: string;
  service: string;
  text: string;
  source?: "google" | "facebook";
  rating?: number;
  date?: string;
  highlight?: string | string[];
  featured?: boolean;
};

export const testimonials: Testimonial[] = [
  {
    name: "Anika S.",
    service: "Ombre brows",
    text: "The shape looked soft and balanced, not harsh. The consultation made me feel comfortable before starting.",
    highlight: ["soft and balanced, not harsh", "made me feel comfortable"],
    featured: true,
  },
  {
    name: "Priya M.",
    service: "Lash lift and tint",
    text: "My lashes looked lifted but still natural. It made my morning routine much quicker.",
    highlight: "lifted but still natural",
  },
  {
    name: "Meera K.",
    service: "Hydra facial",
    text: "My skin felt fresh and hydrated after the facial, and the service felt calm from start to finish.",
    highlight: "fresh and hydrated",
  },
  {
    name: "Nisha R.",
    service: "Threading and brow shaping",
    text: "Clean shaping, careful threading, and no rushed feeling. I liked how detailed the brow check was.",
    highlight: "careful threading, and no rushed feeling",
  },
  {
    name: "Jasleen P.",
    service: "Basic henna",
    text: "The henna design was neat and elegant for my event. The appointment felt friendly and professional.",
    highlight: "neat and elegant",
  },
  {
    name: "Sara A.",
    service: "Waxing services",
    text: "Comfortable appointment, clear communication, and a clean finish. I would book again for maintenance.",
    highlight: "a clean finish",
  },
];

// Gallery "Treatment stories". `serviceTitle` must match a `services` title:
// GalleryStories uses it to link the card (landing page, else the /services
// section), so every card links somewhere.
export const galleryStories = [
  {
    title: "Soft powder brow refresh",
    service: "Microshading",
    serviceTitle: "Microshading & Ombre Brows",
    linkLabel: "Microshading and ombre brows",
    image: stockPhotos.brow.src,
    imageAlt: stockPhotos.brow.alt,
    description: "A natural-looking brow finish for a client who wanted fuller shape without a heavy makeup effect.",
  },
  {
    title: "Lifted everyday lashes",
    service: "Lash Lift & Tinting",
    serviceTitle: "Lash Lift & Tinting",
    linkLabel: "Lash lift and tint",
    image: stockPhotos.lashes.src,
    imageAlt: stockPhotos.lashes.alt,
    description: "A low-maintenance lash result designed for definition, curl, and a softer daily routine.",
  },
  {
    title: "Gentle soy-based waxing care",
    service: "Nufree Waxing",
    serviceTitle: "Nufree Waxing",
    linkLabel: "Waxing prices",
    image: stockPhotos.nufree.src,
    imageAlt: stockPhotos.nufree.alt,
    description: "A gentle hair removal session using the antimicrobial, soy-based Nufree system, ideal for sensitive skin.",
  },
  {
    title: "Event-ready henna details",
    service: "Henna Services",
    serviceTitle: "Waxing, Threading & Henna",
    linkLabel: "Bridal henna",
    image: stockPhotos.henna.src,
    imageAlt: stockPhotos.henna.alt,
    description: "A clean floral-inspired design direction for a client preparing for a special celebration.",
  },
  {
    title: "Hydrated glow facial",
    service: "Facial Treatments",
    serviceTitle: "Facial Treatments",
    linkLabel: "Facials and prices",
    image: stockPhotos.facial.src,
    imageAlt: stockPhotos.facial.alt,
    description: "A skin-care appointment focused on hydration, refreshed texture, and a comfortable post-facial glow.",
  },
  {
    title: "Elegant event makeup look",
    service: "Makeup Services",
    serviceTitle: "Bridal & Event Makeup",
    linkLabel: "Bridal and event makeup",
    image: stockPhotos.makeup.src,
    imageAlt: stockPhotos.makeup.alt,
    description: "A natural yet glamorous makeup style designed for a special event, highlighting glowing skin and defined eyes.",
  },
];


export const pages = [
  { path: "/", priority: 1 },
  { path: "/about", priority: 0.8 },
  { path: "/services", priority: 0.95 },
  { path: "/offers", priority: 0.9 },
  { path: "/areas", priority: 0.7 },
  { path: "/gallery", priority: 0.75 },
  { path: "/testimonials", priority: 0.65 },
  { path: "/faqs", priority: 0.75 },
  { path: "/booking", priority: 0.9 },
  { path: "/contact", priority: 0.9 },
  { path: "/blog", priority: 0.7 },
];

/** Offer JSON-LD for the limited-time threading price (empty when the offer is off). */
export function threadingOfferLd() {
  const t = offers.threading;
  if (!t.active) return [];
  return [
    {
      "@type": "Offer",
      name: `${t.item} in ${contact.city}, ${t.price}`,
      description: `${t.item} for ${t.price} for a limited time (regular ${threadingRegular()}).`,
      price: String(t.priceValue),
      priceCurrency: "CAD",
      url: `${siteUrl}/offers`,
      ...(t.validThrough ? { validThrough: t.validThrough } : {}),
      itemOffered: { "@type": "Service", name: "Eyebrow threading", areaServed: contact.city },
    },
  ];
}

export function businessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    "@id": `${siteUrl}/#business`,
    name: contact.businessName,
    url: siteUrl,
    // Real photos of the premises first: Google uses these for the business.
    image: [studio.room, studio.front, studio.station, studio.portrait].map((p) => `${siteUrl}${p.src}`),
    description:
      "Professional beauty salon and medical esthetician studio specializing in microshading, ombre brows, lash lifts, facials, waxing, threading, tinting, and henna services.",
    telephone: "+14377716094",
    email: contact.email,
    founder: {
      "@type": "Person",
      name: contact.owner,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: contact.shortAddress,
      addressLocality: contact.city,
      addressRegion: contact.region,
      postalCode: contact.postalCode,
      addressCountry: "CA",
    },
    priceRange: "$$",
    areaServed: [
      { "@type": "City", name: "Mississauga", containedInPlace: { "@type": "State", name: "Ontario" } },
      "Greater Toronto Area",
    ],
    knowsAbout: ["Eyebrow threading", "Waxing", "Facials", "Microshading", "Lash lift", "Henna"],
    makesOffer: [
      ...threadingOfferLd(),
      ...services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.text,
        },
      })),
    ],
  };
}

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${siteUrl}/faqs#faq`,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
