"use client";

// The single rendering template for every landing-page family.
//
// TWO INVARIANTS — do not break these:
//
// 1. This file MUST NOT import src/data/landingPages (the registry). It is a
//    client component; importing the registry would bundle every record — all
//    long-form copy, every FAQ, for every page — into this page's JS payload.
//    The route resolves the one record it needs on the server and passes it in.
//
// 2. This file MUST NOT render any head/SEO output. The route owns <head> via
//    Next's `metadata` export. A client-rendered title or canonical is
//    invisible to crawlers that do not execute JS, which is the exact class of
//    defect this project was brought in to fix.

import Image from "next/image";
import Link from "next/link";
import {
  Sparkles,
  Flower2,
  Heart,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Leaf,
  Droplets,
  Scissors,
  Eye,
  Brush,
  CalendarClock,
  MapPin,
  Phone,
  MessageCircle,
  Star,
  Info,
  AlertTriangle,
  Wallet,
} from "lucide-react";
import { contact } from "@/lib/site";
import type { LandingPage } from "@/data/landingPages/types";
import type { LinkedContent, LinkSegment } from "@/data/landingPages/linking";
import { FaqItems, PageHero, PriceList, SectionHead } from "@/components/ui";

// Explicit map, not `import * as Icons` — a namespace import pulls the whole
// lucide package into this client bundle. Keys mirror iconRegistry in
// src/data/landingPages/types.ts, where they are type-checked, so an unknown
// key is a compile error rather than a blank space on a live page.
const ICONS = {
  Sparkles,
  Flower2,
  Heart,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Leaf,
  Droplets,
  Scissors,
  Eye,
  Brush,
  CalendarClock,
  MapPin,
  Phone,
  MessageCircle,
  Star,
  Info,
  AlertTriangle,
  Wallet,
};

/** Closed union so every CTA reports a known surface — no free-text labels. */
export type CtaLocation =
  | "hero"
  | "after-price-table"
  | "closing"
  | "sticky-bar"
  | "inline-call"
  | "inline-whatsapp";

export interface PageSummaryProp {
  slug: string;
  pathname: string;
  h1: string;
  metaDescription: string;
  family: LandingPage["family"];
}

export interface LandingTemplateProps {
  page: LandingPage;
  linked: LinkedContent;
  related: PageSummaryProp[];
}

function track(location: CtaLocation, formSourceId: string) {
  if (typeof window === "undefined") return;
  // Read/derive rather than stub: analytics snippets commonly redefine gtag,
  // so pushing to the layer directly is what actually survives in production.
  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({
    event: "landing_cta_click",
    cta_location: location,
    page_source_id: formSourceId,
  });
}

function Segments({ segments }: { segments: LinkSegment[] }) {
  return (
    <>
      {segments.map((s, i) =>
        s.href ? (
          <Link key={i} href={s.href}>
            {s.text}
          </Link>
        ) : (
          <span key={i}>{s.text}</span>
        )
      )}
    </>
  );
}

function CtaBlock({
  page,
  location,
  heading,
  body,
}: {
  page: LandingPage;
  location: CtaLocation;
  heading: string;
  body: string;
}) {
  return (
    <div className="landing-cta" data-reveal="">
      <h2>{heading}</h2>
      <p>{body}</p>
      <div className="btn-row">
        <a className="btn btn--whatsapp" href={contact.whatsAppHref} onClick={() => track(location, page.formSourceId)}>
          <MessageCircle className="icon" aria-hidden="true" /> Message on WhatsApp
        </a>
        <a className="btn btn--primary" href={contact.phoneHref} onClick={() => track(location, page.formSourceId)}>
          <Phone className="icon" aria-hidden="true" /> {contact.phone}
        </a>
        <Link className="btn btn--ghost" href="/contact#enquiry" onClick={() => track(location, page.formSourceId)}>
          Send an enquiry
        </Link>
      </div>
    </div>
  );
}

// First-party photos of the actual room (see images.ts VERIFIED.studio*).
const isStudio = (src: string) => src.startsWith("/images/studio/");
const STUDIO_CAPTION = `Our treatment room at ${contact.shortAddress}, ${contact.city}`;

const FAMILY_LABEL: Record<LandingPage["family"], string> = { service: "Service", guide: "Guide", area: "Areas we serve" };

export function LandingTemplate({ page, linked, related }: LandingTemplateProps) {
  const [hero, ...gallery] = page.images;
  const sidePhoto = gallery[0] ?? hero;
  const morePhotos = gallery.slice(1);
  const parent =
    page.family === "guide"
      ? { name: "FAQs", href: "/faqs" }
      : page.family === "area"
        ? { name: "Areas we serve", href: "/areas" }
        : { name: "Services", href: "/services" };
  const crumbs = [{ name: "Home", href: "/" }, parent, { name: page.navLabel, href: page.pathname }];

  return (
    <div className="landing-page">
      <PageHero
        crumbs={crumbs}
        eyebrow={FAMILY_LABEL[page.family]}
        title={page.h1}
        lead={<Segments segments={linked.intro} />}
        meta={
          <span>
            <MapPin className="icon" aria-hidden="true" /> {contact.address}
          </span>
        }
        actions={
          <>
            <a className="btn btn--whatsapp" href={contact.whatsAppHref} onClick={() => track("hero", page.formSourceId)}>
              <MessageCircle className="icon" aria-hidden="true" /> Book on WhatsApp
            </a>
            <a className="btn btn--ghost" href={contact.phoneHref} onClick={() => track("hero", page.formSourceId)}>
              <Phone className="icon" aria-hidden="true" /> {contact.phone}
            </a>
          </>
        }
        media={hero ? { src: hero.src, alt: hero.alt } : undefined}
      />

      {/* Body copy in one readable column beside a sticky photo. */}
      <section className="section" aria-label={page.h1}>
        <div className="container split split--top">
          <div className="split__body landing-copy">
            {linked.sections.map((section) => (
              <div className="landing-copy__item" key={section.heading} data-reveal="">
                <h2>{section.heading}</h2>
                <p>
                  <Segments segments={section.body} />
                </p>
              </div>
            ))}
          </div>
          {sidePhoto && (
            <div className="split__media">
              <figure className="landing-figure">
                <div className="media media--portrait" data-reveal-img="">
                  <Image src={sidePhoto.src} alt={sidePhoto.alt} width={900} height={1125} sizes="(min-width: 900px) 45vw, 92vw" />
                </div>
                {isStudio(sidePhoto.src) && <figcaption>{STUDIO_CAPTION}</figcaption>}
              </figure>
            </div>
          )}
        </div>
      </section>

      {morePhotos.length > 0 && (
        <section className="section section--flush-top" aria-label="Photos">
          <div className="container landing-gallery" data-reveal-group="">
            {morePhotos.map((g) => (
              <figure className="landing-figure" key={g.src}>
                <div className="media" data-reveal-img="">
                  <Image src={g.src} alt={g.alt} width={900} height={680} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw" />
                </div>
                {isStudio(g.src) && <figcaption>{STUDIO_CAPTION}</figcaption>}
              </figure>
            ))}
          </div>
        </section>
      )}

      <section className="section section--cream" aria-labelledby="landing-benefits">
        <div className="container">
          <SectionHead
            eyebrow="Why clients choose it"
            title={
              <>
                What to <em>expect.</em>
              </>
            }
            id="landing-benefits"
            align="center"
          />
          <div className="info-cards" data-reveal-group="">
            {page.benefits.map((b) => {
              const Icon = ICONS[b.icon];
              return (
                <article className="info-card" key={b.title}>
                  <Icon className="icon" aria-hidden="true" />
                  <h3>{b.title}</h3>
                  <p>{b.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {page.priceTable && (
        <section className="section" aria-labelledby="landing-prices">
          <div className="container">
            <SectionHead eyebrow="Published pricing" title={page.priceTable.caption} id="landing-prices" />
            <PriceList rows={page.priceTable.rows.map((r) => ({ name: r.label, price: r.price, meta: r.note }))} />

            {/* Peak-intent CTA: the moment someone has just read the price is when
                they are closest to deciding, and it is the surface most sites
                leave empty. */}
            <CtaBlock
              page={page}
              location="after-price-table"
              heading="Ready to book this?"
              body="Prices above are the published rates. Message or call to check availability and you will get a straight answer on timing and what the appointment involves."
            />
          </div>
        </section>
      )}

      <section className={`section${page.priceTable ? " section--cream" : ""}`} aria-labelledby="landing-faq-title">
        <div className="container">
          <SectionHead
            eyebrow="Questions"
            title={
              <>
                Frequently <em>asked.</em>
              </>
            }
            id="landing-faq-title"
          />
          {/* Native details/summary: the answers are in the server-rendered HTML,
              open before hydration and are fully crawlable. */}
          <div className="faq-single" data-reveal="">
            <FaqItems items={page.faqs} />
          </div>
          <CtaBlock page={page} location="closing" heading={page.ctaHeading} body={page.ctaBody} />
        </div>
      </section>

      {related.length > 0 && (
        <section className="section" aria-labelledby="landing-related">
          <div className="container">
            <SectionHead
              eyebrow="Related"
              title={
                <>
                  You might also be <em>looking for.</em>
                </>
              }
              id="landing-related"
            />
            <div className="post-list" data-batch="">
              {related.map((r) => (
                <article className="post-card" key={r.slug}>
                  <div className="post-card__body">
                    <span className="post-card__cat">{FAMILY_LABEL[r.family]}</span>
                    <h3 className="post-card__title">
                      <Link className="post-card__link" href={r.pathname}>
                        {r.h1}
                      </Link>
                    </h3>
                    <p>{r.metaDescription}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}