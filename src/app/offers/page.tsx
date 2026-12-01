import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MessageCircle, Sparkles, Tag } from "lucide-react";
import { claimHref, CallBtn, FaqCols, PageHero, PriceList, SectionHead, TextLink, WhatsAppIcon } from "@/components/ui";
import { getServicePage } from "@/data/landingPages";
import { contact, menuPrice, offerFor, offers, siteUrl, stockPhotos, threadingRegular } from "@/lib/site";

const T = offers.threading;
const F = offers.firstVisit;

export const metadata: Metadata = {
  title: { absolute: T.active ? `Threading $5 & ${F.percent}% Off First Visit, Mississauga | Honey Bloom` : "Offers | Honey Bloom Beauty, Mississauga" },
  description: [
    T.active && `Eyebrow threading in Mississauga for just ${T.price} for a limited time (regular ${threadingRegular()}).`,
    F.active && `New clients get ${F.percent}% off their first visit.`,
    "Book by WhatsApp or call Honey Bloom Beauty.",
  ]
    .filter(Boolean)
    .join(" "),
  alternates: { canonical: "/offers" },
};

const OFFER_FAQS = [
  ...(T.active
    ? [
        {
          question: `Is eyebrow threading really ${T.price}?`,
          answer: `Yes. For a limited time eyebrow threading at Honey Bloom Beauty is ${T.price} instead of the regular ${threadingRegular()}. Other threading areas, such as upper lip (${menuPrice("Threading", "Upper Lips")}) and full face (${menuPrice("Threading", "Full Face")}), stay at their menu prices.`,
        },
        {
          question: "How long does the threading offer last?",
          answer: T.validThrough
            ? `The ${T.price} price runs until ${new Date(`${T.validThrough}T12:00:00`).toLocaleDateString("en-CA", { month: "long", day: "numeric", year: "numeric" })}.`
            : `It is a limited-time offer. This page is updated when it ends, so if the ${T.price} price is shown here it still applies.`,
        },
      ]
    : []),
  ...(F.active
    ? [
        {
          question: `Who gets ${F.percent}% off the first visit?`,
          answer: `Anyone visiting Honey Bloom Beauty for the first time, on any service. Mention the offer when you message or call to book. ${F.terms.includes("combined") ? "It cannot be combined with other offers." : ""}`.trim(),
        },
      ]
    : []),
  {
    question: "How do I claim an offer?",
    answer: `Message the studio on WhatsApp or call ${contact.phone} and say which offer you would like. The buttons on this page open WhatsApp with the message already written.`,
  },
];

export default function OffersPage() {
  const threading = getServicePage("eyebrow-threading-mississauga")?.pathname ?? "/services#menu";
  const browOffer = offerFor("Threading", "Threading");

  const ld = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    "@id": `${siteUrl}/offers#offers`,
    name: "Honey Bloom Beauty offers",
    url: `${siteUrl}/offers`,
    itemListElement: [
      ...(T.active
        ? [
            {
              "@type": "Offer",
              name: `${T.item} for ${T.price}`,
              price: String(T.priceValue),
              priceCurrency: "CAD",
              ...(T.validThrough ? { validThrough: T.validThrough } : {}),
              itemOffered: { "@type": "Service", name: "Eyebrow threading", areaServed: contact.city },
              seller: { "@id": `${siteUrl}/#business` },
            },
          ]
        : []),
      ...(F.active
        ? [
            {
              "@type": "Offer",
              name: `${F.percent}% off your first visit`,
              description: F.terms,
              eligibleCustomerType: "New customers",
              seller: { "@id": `${siteUrl}/#business` },
            },
          ]
        : []),
    ],
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${siteUrl}/offers#faq`,
    mainEntity: OFFER_FAQS.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Offers", href: "/offers" },
        ]}
        eyebrow="Current offers"
        title={
          T.active ? (
            <>
              Eyebrow threading <em>just {T.price}.</em>
            </>
          ) : (
            <>
              Offers at <em>Honey Bloom.</em>
            </>
          )
        }
        lead={[
          T.active && `For a limited time, eyebrow threading in ${contact.city} is ${T.price} (regular ${threadingRegular()}).`,
          F.active && `New clients also get ${F.percent}% off their first visit.`,
        ]
          .filter(Boolean)
          .join(" ")}
        actions={
          <>
            <a className="btn btn--whatsapp" href={claimHref(`Hi Honey Bloom Beauty, I'd like to book with one of your offers.`)} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />
              Claim on WhatsApp
            </a>
            <CallBtn cls="btn btn--ghost" />
          </>
        }
      />

      <section className="section" aria-labelledby="offer-list-title">
        <div className="container">
          <h2 className="sr-only" id="offer-list-title">
            Offers
          </h2>
          <div className="offer-cards" data-reveal-group="">
            {T.active && (
              <article className="offer-card offer-card--dark">
                <span className="pill pill--honey">{T.badge}</span>
                <h3 className="offer-card__title">{T.item}</h3>
                <p className="offer-card__price">
                  {T.price} <s>{threadingRegular()}</s>
                </p>
                <p className="offer-card__terms">{T.terms}</p>
                <a className="btn btn--honey" href={claimHref(`Hi Honey Bloom Beauty, I'd like to book eyebrow threading at the ${T.price} offer.`)} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon />
                  Book threading for {T.price}
                </a>
              </article>
            )}
            {F.active && (
              <article className="offer-card">
                <span className="pill pill--soft">{F.badge}</span>
                <h3 className="offer-card__title">First visit</h3>
                <p className="offer-card__price">{F.percent}% off</p>
                <p className="offer-card__terms">{F.terms}</p>
                <a className="btn btn--primary" href={claimHref(`Hi Honey Bloom Beauty, I'd like to book my first visit with the ${F.percent}% new-client offer.`)} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon />
                  Claim {F.percent}% off
                </a>
              </article>
            )}
          </div>
        </div>
      </section>

      <section className="section section--cream" aria-labelledby="claim-title">
        <div className="container">
          <SectionHead
            eyebrow="How to claim"
            title={
              <>
                Three steps, <em>no codes.</em>
              </>
            }
            id="claim-title"
            align="center"
          />
          <ol className="steps" data-reveal-group="">
            {[
              { icon: Tag, title: "Pick the offer", text: T.active ? `${T.item} for ${T.price}${F.active ? `, or ${F.percent}% off your first visit` : ""}.` : `${F.percent}% off your first visit.` },
              { icon: MessageCircle, title: "Message or call", text: `WhatsApp or call ${contact.phone} and mention the offer when you book.` },
              { icon: Sparkles, title: "Come in", text: `The offer price is applied at the studio, ${contact.shortAddress}, ${contact.city}.` },
            ].map((s, i) => (
              <li className="step-card" key={s.title}>
                <div className="step-card__top">
                  <span className="step-card__num" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="step-card__icon">
                    <s.icon className="icon" aria-hidden="true" />
                  </span>
                </div>
                <h3 className="step-card__title">{s.title}</h3>
                <p className="step-card__text">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {T.active && (
        <section className="section" aria-labelledby="thread-prices-title">
          <div className="container split">
            <div className="split__body">
              <p className="eyebrow" data-reveal="">
                Threading prices
              </p>
              <h2 className="h2" id="thread-prices-title" data-split="">
                The full threading menu, <em>with the offer.</em>
              </h2>
              <PriceList
                rows={[
                  browOffer
                    ? { name: "Eyebrow threading", price: browOffer.price, meta: `${browOffer.badge} offer, regular ${browOffer.was}`, href: threading }
                    : { name: "Eyebrow threading", price: threadingRegular(), href: threading },
                  { name: "Upper lip", price: menuPrice("Threading", "Upper Lips") },
                  { name: "Forehead", price: menuPrice("Threading", "Forehead") },
                  { name: "Chin / neck", price: menuPrice("Threading", "Chin / Neck") },
                  { name: "Cheeks", price: menuPrice("Threading", "Cheeks") },
                  { name: "Sideburns", price: menuPrice("Threading", "Sideburns") },
                  { name: "Full face", price: menuPrice("Threading", "Full Face") },
                ]}
              />
              <div style={{ marginTop: "var(--space-3)" }}>
                <TextLink href={threading}>About eyebrow threading in {contact.city}</TextLink>
              </div>
            </div>
            <div className="split__media">
              <div className="media media--portrait" data-reveal-img="">
                <Image src={stockPhotos.threading.src} alt={stockPhotos.threading.alt} width={900} height={1125} sizes="(min-width: 900px) 45vw, 92vw" />
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="section section--cream" aria-labelledby="offer-faq-title">
        <div className="container">
          <SectionHead
            eyebrow="Offer questions"
            title={
              <>
                Good to <em>know.</em>
              </>
            }
            id="offer-faq-title"
            link={<Link className="text-link" href="/faqs">All questions</Link>}
          />
          <FaqCols items={OFFER_FAQS} />
        </div>
      </section>
    </>
  );
}
