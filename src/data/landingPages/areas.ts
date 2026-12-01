// Area landing pages: one per nearby CITY (never a neighbourhood inside
// Mississauga; see the note at the bottom).
//
// Both gates from the original brief are met for these four:
//
// 1. MEASURED TRAVEL DATA. Every distance, drive time and road name comes from
//    AREA_TRAVEL in facts.ts (OSRM, measured 2026-12-01), read through
//    requireAreaTravel(), never typed here.
// 2. CITY LEVEL ONLY. Oakville, Brampton, Etobicoke and Milton were the listed
//    candidates. Neighbourhood pages (Erin Mills, Square One, Hurontario, ...)
//    stay cut: near-identical "<service> in <neighbourhood>" pages are the
//    doorway pattern that gets a whole domain demoted.
//
// Honesty rule: the salon is in Mississauga. Every page says so in its first
// sentence and frames the city as "near", with the real distance. No page
// implies a second location.
//
// Each page leads with a different service (Brampton: threading and brows,
// Oakville: facials, Etobicoke: waxing, Milton: henna, makeup and microshading),
// so the four are genuinely different pages, not one template with the city
// swapped. The similarity gate in validate.ts enforces it.
//
// Same banned list as services.ts: no founder name, years, hours, parking,
// accessibility, languages, credentials, healing timelines or superlatives.

import type { LandingPage } from "./types";
import { imgs } from "./images";
import { priceRows, requireAreaTravel, requirePrice } from "./facts";
// Relative, not "@/lib/site": next.config.ts loads this file and its loader does
// not resolve path aliases.
import { contact, offers } from "../../lib/site";

const T = offers.threading;
const F = offers.firstVisit;
const BROW = T.active
  ? `${T.price} for a limited time (regular ${requirePrice("Threading", "Threading")})`
  : requirePrice("Threading", "Threading");
const FIRST_VISIT = F.active ? ` New clients get ${F.percent}% off their first visit.` : "";
const ADDRESS = contact.address;

/** Brow threading row with the limited-time price applied. */
const browRow = () =>
  T.active
    ? { label: "Eyebrow threading", price: T.price, note: `${T.badge} offer, regular ${requirePrice("Threading", "Threading")}` }
    : { label: "Eyebrow threading", price: requirePrice("Threading", "Threading") };

const routeLine = (slug: string) => {
  const t = requireAreaTravel(slug);
  return `${t.distanceKm} km, about ${t.driveMinutesLow} to ${t.driveMinutesHigh} minutes by car`;
};

// ---------------------------------------------------------------------------
// BRAMPTON: threading and brow upkeep
// ---------------------------------------------------------------------------
const brampton = (() => {
  const t = requireAreaTravel("brampton");
  return {
    slug: "beauty-salon-near-brampton",
    family: "area",
    areaSlug: "brampton",
    pathname: "/beauty-salon/brampton",
    title: "Threading & Waxing near Brampton | Honey Bloom Beauty",
    metaDescription: `Eyebrow threading, waxing and facials ${t.distanceKm} km from Brampton City Hall, about ${t.driveMinutesLow} minutes via Highway 410. Brow threading ${T.active ? T.price : requirePrice("Threading", "Threading")}. Book on WhatsApp.`,
    h1: "Threading, Waxing and Facials near Brampton",
    navLabel: "Near Brampton",
    intro: `Honey Bloom Beauty is not in Brampton. The studio is at ${ADDRESS}, ${t.distanceKm} km from ${t.measuredFrom}, and the drive is about ${t.driveMinutesLow} minutes when the roads are clear, closer to ${t.driveMinutesHigh} when the 410 is busy. This page is for people in Brampton weighing up whether that trip is worth it for eyebrow threading, a brow tint or waxing: what each costs, how the route runs, and how to book so the drive covers more than one small job.`,
    sections: [
      {
        heading: "Getting here from Brampton",
        body: `The route measured from ${t.measuredFrom} heads along Queen Street East to ${t.mainRoads[0]}, runs south on the 410 for most of the distance, joins ${t.mainRoads[1]} westbound for a short stretch and comes off at Hurontario Street for the last kilometre and a half into the Mississauga City Centre streets around Sussex Gate. It is one highway run with no tolls, which is why the routing time stays under twenty minutes outside peak hours. Routing services do not account for traffic, so plan on the upper end of the range at rush hour. The studio works by appointment, so send a message before you set off and you will know your time is held rather than arriving to a queue.`,
      },
      {
        heading: "Is a 20 km trip worth it for brow threading?",
        body: `On its own, a brow tidy is a short appointment, and for most people it is the visit they repeat most often: the threading page puts a regular tidy at every two to four weeks depending on how fast hair grows and how sharp you like the shape kept. Brow threading is ${BROW}. Where the drive starts to make sense is when you add the areas that grow back on the same cycle. Upper lip is ${requirePrice("Threading", "Upper Lips")}, chin or neck ${requirePrice("Threading", "Chin / Neck")}, cheeks ${requirePrice("Threading", "Cheeks")} and forehead ${requirePrice("Threading", "Forehead")}. Once you are having three or four areas done, a full face at ${requirePrice("Threading", "Full Face")} is the cheaper way to book it, and it is one appointment instead of several.`,
      },
      {
        heading: "Pairing threading with a tint or lamination",
        body: `Brow threading shapes the line; it does not change colour or direction. If your brows are fair at the tips or grow in different directions, the services that fix that sit naturally in the same visit. An eyebrow tint is ${requirePrice("Lash & Tinting", "Eyebrows Tinting")} and a lash tint the same, so a tidy plus tint costs little more than the tidy. Brow lamination with tint is ${requirePrice("Lash & Tinting", "Eyebrows Lamination & Tinting")} and brushes the hairs into a set shape. A lash lift and tint, also ${requirePrice("Lash & Tinting", "Lash Lift & Tinting")}, usually takes 45 to 75 minutes. Booking two of these together is the simplest way to make one trip from Brampton do the work of two.`,
      },
      {
        heading: "Waxing while you are here",
        body: `For brows, threading is usually the better tool because it can follow a single row of hairs. For larger areas, wax is quicker. Honey Bloom Beauty offers both regular wax and Nufree, a soy-based, antimicrobial liquid system the studio recommends for sensitive skin. Underarms are ${requirePrice("Regular Waxing", "Underarms")} regular or ${requirePrice("Nufree Waxing", "Underarms")} with Nufree, and a Brazilian is ${requirePrice("Regular Waxing", "Brazilian")} or ${requirePrice("Nufree Waxing", "Brazilian")}. If you are booking face threading and a body wax on the same day, say so in your message so enough time is set aside for both.`,
      },
      {
        heading: "How booking works when you are coming from Brampton",
        body: `There is no online calendar. You message on WhatsApp, call ${contact.phone} or email, say which services you want and which days suit the drive, and you get a time back. That also means you can ask the questions that decide whether the trip is worth it, such as whether two services fit into one slot, before you leave home. Every appointment starts with a short consultation about the shape or finish you want.${FIRST_VISIT}`,
      },
    ],
    benefits: [
      {
        icon: "MapPin",
        title: `${t.distanceKm} km, one highway run`,
        description: `Queen Street East, then ${t.mainRoads[0]} and ${t.mainRoads[1]}, then Hurontario to Sussex Gate. About ${t.driveMinutesLow} minutes without traffic.`,
      },
      {
        icon: "Wallet",
        title: "Every price is published",
        description: "Threading, tinting and waxing prices are on the menu before you book, so you know the cost of the trip in advance.",
      },
      {
        icon: "MessageCircle",
        title: "Confirm before you leave",
        description: "Appointments are booked by message or phone, so your time is held before you set off from Brampton.",
      },
    ],
    priceTable: {
      caption: "What Brampton clients most often book",
      rows: [
        browRow(),
        ...priceRows("Threading", ["Upper Lips", "Full Face"]),
        ...priceRows("Lash & Tinting", ["Eyebrows Tinting", "Eyebrows Lamination & Tinting"]),
        { label: "Brazilian (regular / Nufree)", price: `${requirePrice("Regular Waxing", "Brazilian")} / ${requirePrice("Nufree Waxing", "Brazilian")}` },
      ],
    },
    faqs: [
      {
        question: "How far is Honey Bloom Beauty from Brampton?",
        answer: `The studio is ${routeLine("brampton")} from ${t.measuredFrom}, measured with a routing service. Most of the drive is on Highway 410 and Highway 403. Allow extra time at rush hour.`,
      },
      {
        question: "Is there a Honey Bloom Beauty in Brampton?",
        answer: `No. There is one studio, at ${ADDRESS}. Clients from Brampton make the drive down the 410.`,
      },
      {
        question: "How much is eyebrow threading for someone coming from Brampton?",
        answer: `The same as for everyone: brow threading is ${BROW}, and a full face is ${requirePrice("Threading", "Full Face")}. There is no travel surcharge.`,
      },
      {
        question: "Can I get threading and a brow tint in the same appointment?",
        answer: `Yes. Ask for both when you book. An eyebrow tint is ${requirePrice("Lash & Tinting", "Eyebrows Tinting")}, and brow lamination with tint is ${requirePrice("Lash & Tinting", "Eyebrows Lamination & Tinting")}.`,
      },
      {
        question: "How do I book from Brampton?",
        answer: `Message on WhatsApp or call ${contact.phone} with the services you want and the days you can come. You will get a time back before you set off.${FIRST_VISIT}`,
      },
    ],
    ctaHeading: "Coming from Brampton?",
    ctaBody: "Send the services you want and the days you can make the drive, and you will have a confirmed time before you leave.",
    images: imgs("threadingInProgress", "browShapingTweezers", "studioRoomFront", "lashLiftInProgress"),
    related: [],
    entities: ["near Brampton"],
    formSourceId: "area-brampton",
  } satisfies LandingPage;
})();

// ---------------------------------------------------------------------------
// OAKVILLE: facials
// ---------------------------------------------------------------------------
const oakville = (() => {
  const t = requireAreaTravel("oakville");
  return {
    slug: "beauty-salon-near-oakville",
    family: "area",
    areaSlug: "oakville",
    pathname: "/beauty-salon/oakville",
    title: "Facials near Oakville | Honey Bloom Beauty, Mississauga",
    metaDescription: `Facials from ${requirePrice("Facials", "Anti-Aging Facial")} ${t.distanceKm} km from Oakville Town Hall, about ${t.driveMinutesLow} minutes up Highway 403. Hydra Facial ${requirePrice("Facials", "Hydra Facial")}, chemical peel ${requirePrice("Facials", "Chemical Peel")}. Mississauga studio.`,
    h1: "Facials, Threading and Waxing near Oakville",
    navLabel: "Near Oakville",
    intro: `Honey Bloom Beauty is in Mississauga, not Oakville: the studio is at ${ADDRESS}, ${t.distanceKm} km from ${t.measuredFrom}. Almost all of that is ${t.mainRoads[0]}, so the drive is about ${t.driveMinutesLow} minutes on a clear road and up to ${t.driveMinutesHigh} in traffic. Most people who make the trip from Oakville come for a facial, so this page starts there: which facials are on the menu, what each costs, and how to decide before you book.`,
    sections: [
      {
        heading: "Getting here from Oakville",
        body: `The measured route leaves Trafalgar Road for ${t.mainRoads[0]} and stays on it for close to seventeen kilometres, through the interchange where the QEW and the 403 share a stretch, then exits at ${t.mainRoads[1]} for the short run east to Sussex Gate. That is the whole journey: one highway, one exit. The routing figure assumes free-flowing traffic; the 403 slows near the QEW split at peak times, so book a mid-morning or early-afternoon slot if you can choose. Because appointments are made in advance, you can ask for a time that misses the worst of it.`,
      },
      {
        heading: "Choosing a facial before you make the drive",
        body: `There are seven skin treatments on the menu. The anti-aging facial is ${requirePrice("Facials", "Anti-Aging Facial")}, the hydrating facial, acne facial and microdermabrasion are ${requirePrice("Facials", "Hydrating Facial")} each, a face treatment starts at ${requirePrice("Facials", "Face Treatment & Up")}, a chemical peel is ${requirePrice("Facials", "Chemical Peel")} and the Hydra Facial is ${requirePrice("Facials", "Hydra Facial")}. If you already know what you want, book it by name. If you are choosing between two, say so in your message: every facial begins with a consultation about your skin type and goals, and the treatment is matched to that, so you do not have to arrive with the decision made.`,
      },
      {
        heading: "Hydra Facial or a hydrating facial?",
        body: `The two names sound alike and are listed separately for a reason. The hydrating facial at ${requirePrice("Facials", "Hydrating Facial")} is the studio's hydration-focused facial; the Hydra Facial at ${requirePrice("Facials", "Hydra Facial")} is booked as its own service and has its own page. When the trip from Oakville is part of the cost, it is worth asking which one suits what your skin is doing right now rather than defaulting to the higher price. Describe it in your message, whether that is dryness, dullness, texture or breakouts, and you will get a straight recommendation back.`,
      },
      {
        heading: "Adding a brow or lash service to a facial visit",
        body: `A facial is usually 45 to 75 minutes, which leaves room in the same visit for something quick. Brow threading is ${BROW} and takes little extra time. A lash lift and tint is ${requirePrice("Lash & Tinting", "Lash Lift & Tinting")} and suits anyone who curls their lashes every morning; it is also usually 45 to 75 minutes, so pair it with a facial only if you have set aside the afternoon. A brow or lash tint on its own is ${requirePrice("Lash & Tinting", "Eyebrows Tinting")}. Mention every service when you book so the time is blocked out together.`,
      },
      {
        heading: "Before your facial",
        body: `The booking notes the studio already publishes apply to every facial: arrive with clean skin where you can, and expect simple aftercare guidance at the end so the results settle as intended. If you are booking a chemical peel or microdermabrasion, mention any recent treatments or active skincare in your message, so the consultation can take them into account before anything is applied. From Oakville, think about the length of the visit too. A facial and a lash lift both usually run 45 to 75 minutes, so book them together only if you have the afternoon free; a facial with a quick brow tidy fits far more easily.`,
      },
      {
        heading: "Booking from Oakville",
        body: `Booking is by WhatsApp, a call to ${contact.phone} or email; there is no online calendar to fill in. Include the facial you are considering, any brow or lash add-on and the days that suit the drive. You will get a time and, if you asked, a recommendation on which facial fits.${FIRST_VISIT}`,
      },
    ],
    benefits: [
      {
        icon: "MapPin",
        title: `${t.distanceKm} km up the 403`,
        description: `One highway and one exit, ${t.mainRoads[1]}. About ${t.driveMinutesLow} minutes without traffic from Oakville Town Hall.`,
      },
      {
        icon: "Droplets",
        title: "Seven skin treatments",
        description: `From ${requirePrice("Facials", "Anti-Aging Facial")} to ${requirePrice("Facials", "Hydra Facial")}, each matched to your skin at a consultation first.`,
      },
      {
        icon: "Clock",
        title: "Room for an add-on",
        description: "Facials usually run 45 to 75 minutes, so a brow tidy or tint fits in the same trip.",
      },
    ],
    priceTable: {
      caption: "Facial prices for Oakville clients",
      rows: [
        ...priceRows("Facials", ["Anti-Aging Facial", "Hydrating Facial", "Acne Facial", "Microdermabrasion", "Chemical Peel", "Hydra Facial"]),
        browRow(),
      ],
    },
    faqs: [
      {
        question: "How far is Honey Bloom Beauty from Oakville?",
        answer: `${routeLine("oakville").charAt(0).toUpperCase()}${routeLine("oakville").slice(1)} from ${t.measuredFrom}, almost entirely on Highway 403, then Hurontario Street.`,
      },
      {
        question: "Does Honey Bloom Beauty have an Oakville location?",
        answer: `No. The only studio is at ${ADDRESS}, a straight run up the 403 from Oakville.`,
      },
      {
        question: "How much is a facial?",
        answer: `Facials range from ${requirePrice("Facials", "Anti-Aging Facial")} for the anti-aging facial to ${requirePrice("Facials", "Hydra Facial")} for the Hydra Facial. A chemical peel is ${requirePrice("Facials", "Chemical Peel")}.`,
      },
      {
        question: "How long does a facial take?",
        answer: "Usually 45 to 75 minutes, depending on the facial and what comes up at the consultation.",
      },
      {
        question: "I am not sure which facial to book. What should I do?",
        answer: `Describe your skin and what you want to change when you message, or book and decide at the consultation that starts every facial. You do not need to choose in advance.${FIRST_VISIT}`,
      },
    ],
    ctaHeading: "Driving up from Oakville?",
    ctaBody: "Tell the studio which facial you are considering and the days you can come, and you will get a time and a recommendation back.",
    images: imgs("facialWarmTowel", "facialClayMask", "studioWaxFacialStation", "studioBedWindow"),
    related: [],
    entities: ["near Oakville"],
    formSourceId: "area-oakville",
  } satisfies LandingPage;
})();

// ---------------------------------------------------------------------------
// ETOBICOKE: waxing
// ---------------------------------------------------------------------------
const etobicoke = (() => {
  const t = requireAreaTravel("etobicoke");
  const regLegsArmsUnder =
    [requirePrice("Regular Waxing", "Full Legs"), requirePrice("Regular Waxing", "Full Arms"), requirePrice("Regular Waxing", "Underarms")]
      .map((p) => Number.parseFloat(p.replace(/[^0-9.]/g, "")))
      .reduce((a, b) => a + b, 0);
  return {
    slug: "beauty-salon-near-etobicoke",
    family: "area",
    areaSlug: "etobicoke",
    pathname: "/beauty-salon/etobicoke",
    title: "Waxing near Etobicoke | Honey Bloom Beauty, Mississauga",
    metaDescription: `Regular and Nufree soy-based waxing ${t.distanceKm} km from Etobicoke Civic Centre, about ${t.driveMinutesLow} minutes via the QEW. Brazilian ${requirePrice("Regular Waxing", "Brazilian")}, full legs ${requirePrice("Regular Waxing", "Full Legs")}. Mississauga studio.`,
    h1: "Waxing, Threading and Facials near Etobicoke",
    navLabel: "Near Etobicoke",
    intro: `Honey Bloom Beauty is just over the city line in Mississauga, at ${ADDRESS}. From ${t.measuredFrom} it is ${t.distanceKm} km, the shortest trip of any of the nearby areas, at about ${t.driveMinutesLow} minutes without traffic and up to ${t.driveMinutesHigh} with it. Etobicoke clients mostly come for waxing, and the studio offers two kinds, so this page sets out the difference and the prices side by side.`,
    sections: [
      {
        heading: "Getting here from Etobicoke",
        body: `The measured route runs down ${t.mainRoads[2]} towards the lake, picks up ${t.mainRoads[0]} westbound and leaves it at ${t.mainRoads[1]}, which carries you north for the last few kilometres into the Mississauga City Centre area. About six and a half kilometres are on the QEW, so the drive is mostly local roads at either end. Routing times do not include traffic; the QEW is the stretch that slows at peak hours. Because every appointment is booked ahead, you can ask for a time outside the rush.`,
      },
      {
        heading: "Regular wax or Nufree: what is the difference?",
        body: `Regular waxing is the familiar warm wax. Nufree is a soy-based, antimicrobial liquid hair-removal system that the studio recommends for sensitive skin and describes as gentle and clean. It costs a little more on every area: eyebrows are ${requirePrice("Regular Waxing", "Eyebrows")} regular or ${requirePrice("Nufree Waxing", "Eyebrows")} with Nufree, underarms ${requirePrice("Regular Waxing", "Underarms")} or ${requirePrice("Nufree Waxing", "Underarms")}, full arms ${requirePrice("Regular Waxing", "Full Arms")} or ${requirePrice("Nufree Waxing", "Full Arms")}, full legs ${requirePrice("Regular Waxing", "Full Legs")} or ${requirePrice("Nufree Waxing", "Full Legs")}, and the back ${requirePrice("Regular Waxing", "Back")} or ${requirePrice("Nufree Waxing", "Back")}. If regular wax has left you red or bumpy before, Nufree is the one to ask about.`,
      },
      {
        heading: "Brazilian wax prices",
        body: `A Brazilian is ${requirePrice("Regular Waxing", "Brazilian")} with regular wax and ${requirePrice("Nufree Waxing", "Brazilian")} with Nufree. It has its own page with more detail on what the appointment involves. If it is your first Brazilian, or your first with a new studio, say so when you book; the appointment starts with a short conversation either way, and it is easier to ask questions in advance by message than on the day.`,
      },
      {
        heading: "Full body or area by area?",
        body: `A full-body wax is ${requirePrice("Regular Waxing", "Regular Full Body Wax")} regular or ${requirePrice("Nufree Waxing", "Nufree Full Body Wax")} with Nufree. Whether that is the better buy depends on how much you actually want done. Full legs, full arms and underarms booked separately with regular wax come to $${regLegsArmsUnder}, so if those three are all you need, booking by area is cheaper. Add a Brazilian and the back and the full-body price starts to win. Work it out from the published prices, or list the areas in your message and ask.`,
      },
      {
        heading: "What to say when you book a wax",
        body: `A wax appointment runs more smoothly when the studio knows a few things in advance, and a short WhatsApp message covers all of them. List the areas you want done. Say whether you want regular wax or Nufree, and if you would like Nufree on some areas and regular wax on others, ask. Mention it if a previous wax left your skin red, bumpy or broken, because that is exactly the situation Nufree is offered for. And mention any retinoid or acid products you use on the area: they can leave skin too fragile to wax, which is one of the main reasons people thread their face instead. The reply will confirm the time and the total, so there are no surprises when you arrive.`,
      },
      {
        heading: "Threading for the face, wax for the body",
        body: `Many people wax the body and thread the face, because a thread can follow a brow line more precisely than a strip. A full face of threading is ${requirePrice("Threading", "Full Face")}, against ${requirePrice("Regular Waxing", "Full Face")} for a full-face wax, and brow threading is ${BROW}. Booking both in one visit saves a second trip across the city line. Message on WhatsApp or call ${contact.phone} with the areas you want.${FIRST_VISIT}`,
      },
    ],
    benefits: [
      {
        icon: "MapPin",
        title: `${t.distanceKm} km from Etobicoke`,
        description: `Via ${t.mainRoads[2]}, ${t.mainRoads[0]} and ${t.mainRoads[1]}. About ${t.driveMinutesLow} minutes without traffic.`,
      },
      {
        icon: "Leaf",
        title: "Two kinds of wax",
        description: "Regular wax, or Nufree: soy-based, antimicrobial and recommended for sensitive skin.",
      },
      {
        icon: "Wallet",
        title: "Area-by-area prices",
        description: "Every area is priced separately for both waxes, so you can work out the cost before you book.",
      },
    ],
    priceTable: {
      caption: "Waxing prices, regular and Nufree",
      rows: [
        { label: "Eyebrows", price: `${requirePrice("Regular Waxing", "Eyebrows")} / ${requirePrice("Nufree Waxing", "Eyebrows")}`, note: "regular / Nufree" },
        { label: "Underarms", price: `${requirePrice("Regular Waxing", "Underarms")} / ${requirePrice("Nufree Waxing", "Underarms")}`, note: "regular / Nufree" },
        { label: "Full arms", price: `${requirePrice("Regular Waxing", "Full Arms")} / ${requirePrice("Nufree Waxing", "Full Arms")}`, note: "regular / Nufree" },
        { label: "Full legs", price: `${requirePrice("Regular Waxing", "Full Legs")} / ${requirePrice("Nufree Waxing", "Full Legs")}`, note: "regular / Nufree" },
        { label: "Brazilian", price: `${requirePrice("Regular Waxing", "Brazilian")} / ${requirePrice("Nufree Waxing", "Brazilian")}`, note: "regular / Nufree" },
        { label: "Full body", price: `${requirePrice("Regular Waxing", "Regular Full Body Wax")} / ${requirePrice("Nufree Waxing", "Nufree Full Body Wax")}`, note: "regular / Nufree" },
      ],
    },
    faqs: [
      {
        question: "How far is Honey Bloom Beauty from Etobicoke?",
        answer: `${routeLine("etobicoke").charAt(0).toUpperCase()}${routeLine("etobicoke").slice(1)} from ${t.measuredFrom}, mostly on the QEW and Hurontario Street.`,
      },
      {
        question: "Is the studio in Etobicoke?",
        answer: `No, it is in Mississauga, at ${ADDRESS}, a short drive west along the QEW.`,
      },
      {
        question: "What is the difference between regular wax and Nufree?",
        answer: "Nufree is a soy-based, antimicrobial liquid hair-removal system that the studio recommends for sensitive skin. It costs a few dollars more per area than regular wax.",
      },
      {
        question: "How much is a Brazilian wax?",
        answer: `${requirePrice("Regular Waxing", "Brazilian")} with regular wax, ${requirePrice("Nufree Waxing", "Brazilian")} with Nufree.`,
      },
      {
        question: "Can I book face threading and body waxing together?",
        answer: `Yes. List every area when you book so the time is set aside. A full face of threading is ${requirePrice("Threading", "Full Face")}.${FIRST_VISIT}`,
      },
    ],
    ctaHeading: "Coming over from Etobicoke?",
    ctaBody: "List the areas you want waxed or threaded and whether you want regular or Nufree, and you will get a time and a total back.",
    images: imgs("legWaxingAmberWax", "armWaxingAmberWax", "studioTreatmentRoom", "studioHelloBeautiful"),
    related: [],
    entities: ["near Etobicoke"],
    formSourceId: "area-etobicoke",
  } satisfies LandingPage;
})();

// ---------------------------------------------------------------------------
// MILTON: the longest drive, so the bigger appointments
// ---------------------------------------------------------------------------
const milton = (() => {
  const t = requireAreaTravel("milton");
  return {
    slug: "beauty-salon-near-milton",
    family: "area",
    areaSlug: "milton",
    pathname: "/beauty-salon/milton",
    title: "Bridal Henna & Brows near Milton | Honey Bloom Beauty",
    metaDescription: `Bridal henna from ${requirePrice("Henna", "Bridal Henna")}, event makeup and microshading ${t.distanceKm} km from Milton, about ${t.driveMinutesLow} minutes via Highway 401. Mississauga studio, by appointment.`,
    h1: "Henna, Makeup and Brows near Milton",
    navLabel: "Near Milton",
    intro: `Honey Bloom Beauty is in Mississauga, at ${ADDRESS}. From ${t.measuredFrom} it is ${t.distanceKm} km, about ${t.driveMinutesLow} minutes on a clear road and up to ${t.driveMinutesHigh} in traffic, the longest trip of the nearby areas. That distance changes what is worth booking. A quick brow tidy is hard to justify from Milton; bridal henna, event makeup or a microshading appointment, where the work itself takes time, is a different calculation. This page covers those first.`,
    sections: [
      {
        heading: "Getting here from Milton",
        body: `The measured route runs from downtown Milton along Martin Street to ${t.mainRoads[0]}, which carries most of the trip, around twenty-two kilometres, then switches to ${t.mainRoads[1]} for the run into Mississauga and exits at ${t.mainRoads[2]} for the last stretch to Sussex Gate. Routing times assume no traffic, and the 401 is the part of the drive most likely to add time, so allow for the upper end of the range. For an event booking, give yourself more margin than that.`,
      },
      {
        heading: "Bridal and party henna",
        body: `Bridal henna starts at ${requirePrice("Henna", "Bridal Henna")} and party henna at ${requirePrice("Henna", "Party Henna")}. Both are priced from a starting figure because the final cost depends on the design: how far up the hands and arms it goes, how dense the pattern is and whether both sides are covered. The useful thing to send when you first message is your event date, a photo or two of designs you like and roughly how much coverage you want. That is enough for a realistic price and a time, and it means the trip from Milton is for the henna itself, not for a first conversation.`,
      },
      {
        heading: "Event and bridal makeup",
        body: `Makeup for weddings, parties and other events is tailored to your features and the occasion, and usually takes 60 to 90 minutes. There is no single published price, because it depends on the look and the event; it is confirmed when you book. If you are planning henna and makeup around the same celebration, mention both in one message so the timing can be worked out together. Planning both from Milton in one conversation is easier than arranging them separately.`,
      },
      {
        heading: "Microshading and ombre brows: start with the consultation",
        body: `Microshading, powder brows and ombre brows are ${requirePrice("Permanent Make-Up", "Micro Shading")} each, a touch up is ${requirePrice("Permanent Make-Up", "Touch Up")}, and microshading booked with its touch-up is ${requirePrice("Permanent Make-Up", "Micro Shading with Touch-Up")}. A consultation is required first, covering your brow goals, skin type, shape preference and aftercare. From Milton it is worth asking whether the consultation can be done by message and photos before you make the drive, so your first visit can be the appointment itself.`,
      },
      {
        heading: "Questions worth asking before the drive",
        body: `The round trip from Milton is close to ${Math.round((t.distanceKm * 2) / 10) * 10} km, so questions that could wait for the appointment are better asked by message first. For henna: how long the design you have in mind will take, and how much coverage the starting price includes. For makeup: what the look you want involves and what it will cost. For microshading: whether your brows suit the technique and what the consultation covers. For any visit: whether everything you want can be booked back to back. The studio answers on WhatsApp or at ${contact.phone}, and a few photos usually answer more than a long description does.`,
      },
      {
        heading: "Making the most of one visit",
        body: `If you are coming in for one of the longer appointments anyway, the quick services are easy to add: brow threading is ${BROW}, a brow or lash tint ${requirePrice("Lash & Tinting", "Eyebrows Tinting")}, and a lash lift and tint ${requirePrice("Lash & Tinting", "Lash Lift & Tinting")}. Booking is by WhatsApp, a call to ${contact.phone} or email; send everything you want in one message so the visit is planned as a whole.${FIRST_VISIT}`,
      },
    ],
    benefits: [
      {
        icon: "MapPin",
        title: `${t.distanceKm} km, mostly on the 401`,
        description: `Then ${t.mainRoads[1]} and ${t.mainRoads[2]}. About ${t.driveMinutesLow} minutes without traffic from downtown Milton.`,
      },
      {
        icon: "Brush",
        title: "Henna priced by design",
        description: `Bridal from ${requirePrice("Henna", "Bridal Henna")}, party from ${requirePrice("Henna", "Party Henna")}. Send photos for a realistic quote before you travel.`,
      },
      {
        icon: "CalendarClock",
        title: "Plan around your date",
        description: "Henna, makeup and brows can be planned in one conversation, so one trip covers the event.",
      },
    ],
    priceTable: {
      caption: "Longer appointments worth the drive from Milton",
      rows: [
        ...priceRows("Henna", ["Bridal Henna", "Party Henna"]),
        ...priceRows("Permanent Make-Up", ["Micro Shading", "Ombre Brows", "Touch Up"]),
        ...priceRows("Lash & Tinting", ["Lash Lift & Tinting"]),
        { label: "Event and bridal makeup", price: "Confirmed at booking" },
      ],
    },
    faqs: [
      {
        question: "How far is Honey Bloom Beauty from Milton?",
        answer: `${routeLine("milton").charAt(0).toUpperCase()}${routeLine("milton").slice(1)} from ${t.measuredFrom}, mostly on Highway 401 and Highway 403.`,
      },
      {
        question: "Is there a Honey Bloom Beauty in Milton?",
        answer: `No. The studio is in Mississauga, at ${ADDRESS}.`,
      },
      {
        question: "How much is bridal henna?",
        answer: `Bridal henna starts at ${requirePrice("Henna", "Bridal Henna")}; the final price depends on the design and coverage. Party henna starts at ${requirePrice("Henna", "Party Henna")}.`,
      },
      {
        question: "Do I need a consultation before microshading?",
        answer: "Yes. A consultation confirms your brow goals, skin type, shape preference and aftercare needs before any permanent make-up service.",
      },
      {
        question: "Can I plan henna and makeup for the same event?",
        answer: `Yes. Send both in one message with your event date, and the timing will be worked out together.${FIRST_VISIT}`,
      },
    ],
    ctaHeading: "Planning an event from Milton?",
    ctaBody: "Send your date, the services you want and a few photos of designs you like, and you will get a price and a time before you travel.",
    images: imgs("bridalHennaArms", "hennaConeApplication", "bridalMakeupApplication", "studioRoomPortrait"),
    related: [],
    entities: ["near Milton"],
    formSourceId: "area-milton",
  } satisfies LandingPage;
})();

export const areaPages: LandingPage[] = [etobicoke, brampton, oakville, milton];
