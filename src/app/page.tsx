import Image from "next/image";
import Link from "next/link";
import { Flower2, HeartHandshake, MapPin, MessageCircle, Sparkles } from "lucide-react";
import { ServiceCards } from "@/components/ServiceCards";
import { TestimonialsGrid } from "@/components/TestimonialsGrid";
import { claimHref, BookBtn, CallBtn, DirBtn, FaqCols, PriceList, PriceNote, SectionHead, TextLink, WhatsAppIcon } from "@/components/ui";
import { ContactBlock } from "@/components/ContactBlock";
import { AreasGrid } from "@/components/AreasGrid";
import { getServicePage, landingPathForService } from "@/data/landingPages";
import { contact, faqs, fromPrice, mapEmbedUrl, menuPrice, menuStats, offerFor, offers, promises, siteUrl, stockPhotos, studio, studioVideo, threadingRegular } from "@/lib/site";
import { StudioVideo } from "@/components/StudioVideo";

const STEPS = [
  { n: "01", icon: Sparkles, title: "Choose", text: "Pick threading, waxing, a facial, or any brow, lash, henna or makeup service." },
  { n: "02", icon: MessageCircle, title: "Message", text: `WhatsApp, call or email the studio to request a time that suits you.` },
  { n: "03", icon: HeartHandshake, title: "Arrive", text: "A short consultation about your goals and comfort comes before every treatment." },
];

const WHY = [
  { ...promises[0], img: stockPhotos.facial },
  { ...promises[1], img: stockPhotos.brow },
  { ...promises[2], img: studio.room },
];

// Photos for the strip near the end of the page (the ones not already used above).
const STRIP = [
  { ...stockPhotos.hennaApplication, w: 1400, h: 2100 },
  { ...stockPhotos.lashes, w: 1024, h: 683 },
  { ...stockPhotos.henna, w: 800, h: 1000 },
  { ...stockPhotos.waxing, w: 1024, h: 1024 },
  { ...stockPhotos.makeup, w: 1024, h: 576 },
  { ...stockPhotos.bride, w: 574, h: 1024 },
];
const T = offers.threading;
const F = offers.firstVisit;

/** Threading's menu rows, with the limited-time price swapped in. */
const threadRow = (item: string, name = item) => {
  const o = offerFor("Threading", item);
  return o ? { name, price: o.price, meta: `${o.badge} offer, regular ${o.was}` } : { name, price: menuPrice("Threading", item) };
};

export default function Home() {
  const threading = getServicePage("eyebrow-threading-mississauga")?.pathname ?? "/services#menu";
  const waxing = getServicePage("waxing-mississauga")?.pathname ?? "/services#menu";
  const brazilian = getServicePage("brazilian-waxing-mississauga")?.pathname ?? waxing;
  const facials = getServicePage("facials-mississauga")?.pathname ?? "/services#menu";
  const hydra = getServicePage("hydrafacial-mississauga")?.pathname ?? facials;
  const browHref = landingPathForService("Microshading & Ombre Brows");
  const lashHref = landingPathForService("Lash Lift & Tinting");

  const FOCUS = [
    {
      id: "threading",
      name: "Eyebrow threading",
      price: T.active ? `${T.price}` : `From ${threadingRegular()}`,
      was: T.active ? threadingRegular() : null,
      img: stockPhotos.threading,
      href: threading,
      linkLabel: "Threading prices",
      text: "Precise cotton-thread shaping for brows, lip, chin and cheeks. Nothing is applied to the skin, so it suits people who react to wax.",
      rows: [threadRow("Threading", "Eyebrows"), threadRow("Upper Lips", "Upper lip"), threadRow("Full Face", "Full face")],
    },
    {
      id: "waxing",
      name: "Waxing",
      price: fromPrice("Regular Waxing"),
      was: null,
      img: stockPhotos.nufree,
      href: waxing,
      linkLabel: "Waxing prices",
      text: "Regular wax or Nufree, a soy-based, antimicrobial liquid system that is gentle on sensitive skin. Face, body and Brazilian.",
      rows: [
        { name: "Brazilian", price: menuPrice("Regular Waxing", "Brazilian"), href: brazilian },
        { name: "Nufree Brazilian", price: menuPrice("Nufree Waxing", "Brazilian"), href: brazilian },
        { name: "Full legs", price: menuPrice("Regular Waxing", "Full Legs") },
      ],
    },
    {
      id: "facials",
      name: "Facials",
      price: fromPrice("Facials"),
      was: null,
      img: stockPhotos.facial,
      href: facials,
      linkLabel: "Facial prices",
      text: "Hydrating, anti-aging and acne facials, Hydra Facial, microdermabrasion and chemical peels, matched to your skin at a consultation.",
      rows: [
        { name: "Hydra Facial", price: menuPrice("Facials", "Hydra Facial"), href: hydra },
        { name: "Anti-Aging Facial", price: menuPrice("Facials", "Anti-Aging Facial") },
        { name: "Acne Facial", price: menuPrice("Facials", "Acne Facial") },
      ],
    },
  ];

  // Answer-first summary (AEO): read aloud by assistants via `speakable`.
  const quickAnswer = `Honey Bloom Beauty is a beauty studio at ${contact.shortAddress}, ${contact.city}, for eyebrow threading${
    T.active ? ` (now ${T.price} for a limited time, regular ${threadingRegular()})` : ` from ${threadingRegular()}`
  }, regular and Nufree waxing ${fromPrice("Regular Waxing").toLowerCase()}, and facials ${fromPrice("Facials").toLowerCase()}, plus lash lifts, microshading, henna and makeup. Book by WhatsApp or call ${contact.phone}${
    F.active ? `; new clients get ${F.percent}% off their first visit` : ""
  }.`;
  const webPageLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${siteUrl}/#webpage`,
    url: siteUrl,
    name: "Threading, Waxing & Facials in Mississauga",
    about: { "@id": `${siteUrl}/#business` },
    description: quickAnswer,
    speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".quick-answer__text"] },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageLd) }} />
      <section className="hero hero--editorial" data-hero="" aria-labelledby="hero-title">
        <div className="hero__frame">
          <div className="hero__media">
            <Image src={stockPhotos.closeUp.src} alt="" width={stockPhotos.closeUp.w} height={stockPhotos.closeUp.h} priority fetchPriority="high" sizes="100vw" data-hero-img="" />
          </div>
          <div className="container hero__inner">
            <div className="hero__main">
              <h1 className="hero__title" id="hero-title" data-hero-title="">
                <span className="hero__line">Threading,</span> <em className="hero__line">Waxing</em>{" "}
                <span className="hero__line">&amp; Facials</span>{" "}
                <span className="hero__kicker">in Mississauga · {contact.shortAddress}</span>
              </h1>
              <ul className="hero__links" data-hero-fade="" aria-label="Popular treatments">
                <li>
                  <Link href={threading}>
                    Eyebrow Threading{T.active && <b> {T.price}</b>}
                  </Link>
                </li>
                <li>
                  <Link href={brazilian}>Brazilian Wax</Link>
                </li>
                <li>
                  <Link href={hydra}>Hydra Facial</Link>
                </li>
                {lashHref && (
                  <li>
                    <Link href={lashHref}>Lash Lift &amp; Tint</Link>
                  </li>
                )}
                {browHref && (
                  <li>
                    <Link href={browHref}>Microshading</Link>
                  </li>
                )}
                <li>
                  <Link href={getServicePage("bridal-henna-mississauga")?.pathname ?? "/services#menu"}>Bridal Henna</Link>
                </li>
              </ul>
              <p className="hero__sub" data-hero-fade="">
                Personal brow, skin and hair-removal care, by appointment.
                {F.active && <> New clients get {F.percent}% off the first visit.</>}
              </p>
              <div className="btn-row hero__actions" data-hero-fade="">
                <BookBtn cls="btn btn--honey btn--lg" label="Book on WhatsApp" />
                <Link className="btn btn--light btn--lg" href="/services#menu">
                  Services and prices
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tight-bottom" aria-labelledby="quick-title">
        <div className="container">
          <div className="quick-answer" data-reveal="">
            <p className="eyebrow" id="quick-title">
              Quick answer
            </p>
            <p className="quick-answer__text">{quickAnswer}</p>
            <ul className="quick-answer__points">
              <li>
                <b>Threading</b> {T.active ? `${T.price} brows (regular ${threadingRegular()}), limited time` : `brows ${threadingRegular()}`}
              </li>
              <li>
                <b>Waxing</b> {fromPrice("Regular Waxing").toLowerCase()}, Brazilian {menuPrice("Regular Waxing", "Brazilian")}
              </li>
              <li>
                <b>Facials</b> {fromPrice("Facials").toLowerCase()}, Hydra Facial {menuPrice("Facials", "Hydra Facial")}
              </li>
              <li>
                <b>Where</b> {contact.address}
              </li>
              <li>
                <b>Booking</b> by appointment, WhatsApp or {contact.phone}
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="focus-title">
        <div className="container">
          <SectionHead
            eyebrow="Threading · Waxing · Facials"
            title={
              <>
                The three things we do <em>most.</em>
              </>
            }
            id="focus-title"
            lead={`Most clients in ${contact.city} come in for one of these. Prices are the published menu prices.`}
            link={<TextLink href="/services#menu">Full price list</TextLink>}
          />
          <div className="focus-grid" data-reveal-group="">
            {FOCUS.map((f) => (
              <article className="focus-card" id={f.id} key={f.id}>
                <div className="media" data-reveal-img="">
                  {f.was && <span className="svc-card__tag">{T.badge}</span>}
                  <Image src={f.img.src} alt={f.img.alt} width={900} height={1000} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw" />
                </div>
                <div className="focus-card__head">
                  <h3 className="focus-card__name">
                    <Link href={f.href}>
                      {f.name} <span className="sr-only">in {contact.city}</span>
                    </Link>
                  </h3>
                  <span className="focus-card__price">
                    {f.price}
                    {f.was && <s>{f.was}</s>}
                  </span>
                </div>
                <p className="focus-card__text">{f.text}</p>
                <PriceList rows={f.rows} />
                <TextLink href={f.href}>{f.linkLabel}</TextLink>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--flush-top" aria-labelledby="studio-title">
        <div className="container">
          <div className="studio-tour">
            <figure className="studio-tour__video" data-reveal="">
              <StudioVideo
                src={studioVideo.tour.src}
                poster={studioVideo.tour.poster}
                width={studioVideo.tour.w}
                height={studioVideo.tour.h}
                label="Silent video walking through Honey Bloom's treatment room: pink bed, lit mirror, facial machines and wax heaters"
              />
              <figcaption>Filmed in the studio · {contact.shortAddress}</figcaption>
            </figure>
            <div className="studio-tour__body">
              <p className="eyebrow" data-reveal="">
                Inside the studio
              </p>
              <h2 className="h2" id="studio-title" data-split="">
                This is the room <em>you&apos;ll be in.</em>
              </h2>
              <p className="lead" data-reveal="">
                Not a stock photo: this is Honey Bloom&apos;s own treatment room in {contact.city}. You get the room to
                yourself for your appointment, not a chair on a busy salon floor.
              </p>
              <ul className="studio-tour__facts" data-reveal-group="">
                <li>
                  <b>Private room.</b> One treatment bed, so waxing and facials stay discreet.
                </li>
                <li>
                  <b>Equipment on hand.</b> Roll-on wax heaters, a hydro-facial machine and an LED mask.
                </li>
                <li>
                  <b>Good light.</b> A window plus adjustable lamps for close brow and threading work.
                </li>
              </ul>
              <div className="studio-tour__photos" data-reveal-group="">
                <div className="media" data-reveal-img="">
                  <Image src={studio.station.src} alt={studio.station.alt} width={studio.station.w} height={studio.station.h} sizes="(min-width: 900px) 22vw, 46vw" />
                </div>
                <div className="media" data-reveal-img="">
                  <Image src={studio.bedWindow.src} alt={studio.bedWindow.alt} width={studio.bedWindow.w} height={studio.bedWindow.h} sizes="(min-width: 900px) 22vw, 46vw" />
                </div>
              </div>
              <TextLink href="/gallery">More photos of the studio</TextLink>
            </div>
          </div>
        </div>
      </section>

      {(T.active || F.active) && (
        <section className="section section--cream" aria-labelledby="offers-title">
          <div className="container">
            <SectionHead
              eyebrow="Current offers"
              title={
                <>
                  Offers for <em>new and returning clients.</em>
                </>
              }
              id="offers-title"
              align="center"
            />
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
            <p className="note center" style={{ marginTop: "var(--space-3)" }}>
              <Link href="/offers">Offer details and terms</Link>
            </p>
          </div>
        </section>
      )}

      <section className="section" aria-labelledby="services-title">
        <div className="container">
          <SectionHead
            eyebrow="Services"
            title={
              <>
                Treatments with a <em>personal touch.</em>
              </>
            }
            id="services-title"
            lead="Signature brow, lash, skin, waxing, threading, tinting, henna and makeup services, with prices listed."
            link={<TextLink href="/services">See all services</TextLink>}
          />
          <ServiceCards />
        </div>
      </section>

      <section className="section" aria-labelledby="why-title">
        <div className="container">
          <SectionHead
            eyebrow="Why Honey Bloom"
            title={
              <>
                Careful detail, <em>natural results.</em>
              </>
            }
            id="why-title"
            align="center"
          />
          <div className="why-grid" data-reveal-group="">
            {WHY.map((w) => (
              <article className="why-card" key={w.title}>
                <div className="media" data-reveal-img="">
                  <Image src={w.img.src} alt={w.img.alt} width={900} height={720} sizes="(min-width: 768px) 31vw, 92vw" />
                </div>
                <div className="why-card__body">
                  <h3>{w.title}</h3>
                  <p>{w.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--cream steps-band" aria-labelledby="process-title">
        <div className="container">
          <SectionHead
            eyebrow="How it works"
            title={
              <>
                Three steps to <em>your appointment.</em>
              </>
            }
            id="process-title"
            align="center"
            lead="Booking is personal: tell us what you would like and we will find a time and the right treatment for you."
          />
          <ol className="steps" data-reveal-group="">
            {STEPS.map((s) => (
              <li className="step-card" key={s.n}>
                <div className="step-card__top">
                  <span className="step-card__num" aria-hidden="true">
                    {s.n}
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
          <div className="stats-panel" aria-label="The Honey Bloom menu at a glance" role="group" data-reveal="">
            <div className="stats-panel__item">
              <span className="stats-panel__num">
                <span data-count={menuStats.treatments}>{menuStats.treatments}</span>
              </span>
              <span className="stats-panel__label">treatments on the menu</span>
            </div>
            <div className="stats-panel__item">
              <span className="stats-panel__num">
                <span data-count={menuStats.groups}>{menuStats.groups}</span>
              </span>
              <span className="stats-panel__label">service categories</span>
            </div>
            <div className="stats-panel__item">
              <span className="stats-panel__num">
                $<span data-count={menuStats.lowest}>{menuStats.lowest}</span>
              </span>
              <span className="stats-panel__label">treatments from</span>
            </div>
          </div>
        </div>
      </section>

      <section className="quote-band" data-kenburns="" aria-labelledby="quote-title">
        <div className="quote-band__bg">
          <StudioVideo src={studioVideo.wide.src} poster={studioVideo.wide.poster} width={studioVideo.wide.w} height={studioVideo.wide.h} label="" />
        </div>
        <div className="quote-band__inner">
          <p className="eyebrow eyebrow--light" data-quote-fade="">
            <Flower2 className="icon" aria-hidden="true" style={{ display: "inline", verticalAlign: "-3px", marginRight: 8 }} />
            Honey Bloom Beauty
          </p>
          <h2 className="quote-band__text" id="quote-title">
            Your features, <em>beautifully yours.</em>
          </h2>
          <div className="btn-row" data-quote-fade="">
            <BookBtn cls="btn btn--honey" />
            <CallBtn cls="btn btn--light" />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="pricing-title">
        <div className="container">
          <SectionHead
            eyebrow="Prices"
            title={
              <>
                Clear, <em>published prices.</em>
              </>
            }
            id="pricing-title"
            lead="Popular treatments are below. Facials, waxing, threading, henna and the complete menu are on the services page."
            link={<TextLink href="/services#menu">See the full menu</TextLink>}
          />
          <div className="price-cols">
            <div>
              <PriceList
                rows={[
                  { name: "Micro Shading", price: menuPrice("Permanent Make-Up", "Micro Shading"), href: browHref, meta: "Soft powder brow artistry" },
                  { name: "Ombre Brows", price: menuPrice("Permanent Make-Up", "Ombre Brows"), href: browHref, meta: "Consultation required" },
                  { name: "Lash Lift & Tinting", price: menuPrice("Lash & Tinting", "Lash Lift & Tinting"), href: lashHref, meta: "Lifted, defined natural lashes" },
                  { name: "Eyebrows Lamination & Tinting", price: menuPrice("Lash & Tinting", "Eyebrows Lamination & Tinting"), meta: "Brushed-up, set brows" },
                ]}
              />
            </div>
            <div>
              <PriceList
                start={5}
                rows={[
                  { name: "Hydra Facial", price: menuPrice("Facials", "Hydra Facial"), href: hydra, meta: "Deep cleanse and hydration" },
                  { ...threadRow("Threading", "Eyebrow Threading"), href: threading },
                  { name: "Nufree Brazilian", price: menuPrice("Nufree Waxing", "Brazilian"), href: landingPathForService("Nufree Waxing"), meta: "Gentle soy-based hair removal" },
                  { name: "Bridal Henna", price: menuPrice("Henna", "Bridal Henna"), meta: "Custom designs for your day" },
                ]}
              />
            </div>
          </div>
          <div className="price-foot">
            <PriceNote />
          </div>
        </div>
      </section>

      <section className="section section--flush-top" aria-labelledby="photos-title">
        <div className="container">
          <SectionHead
            eyebrow="Gallery"
            title={
              <>
                A look at <em>the work.</em>
              </>
            }
            id="photos-title"
            link={<TextLink href="/gallery">Visit the gallery</TextLink>}
          />
          <div className="photo-strip" data-reveal-group="">
            {STRIP.map((s) => (
              <Link className="photo-strip__item" href="/gallery" key={s.src}>
                <Image src={s.src} alt={s.alt} width={s.w} height={s.h} sizes="(min-width: 1024px) 16vw, (min-width: 640px) 31vw, 46vw" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--blush" aria-labelledby="reviews-title">
        <div className="container">
          <TestimonialsGrid id="reviews-title" limit={5} more="/testimonials" />
        </div>
      </section>

      <section className="section" aria-labelledby="faq-title">
        <div className="container">
          <SectionHead
            eyebrow="FAQ"
            title={
              <>
                Quick <em>answers.</em>
              </>
            }
            id="faq-title"
            lead="Consultations, booking, services, pricing and location."
            link={<TextLink href="/faqs">All questions</TextLink>}
          />
          <FaqCols items={faqs} />
        </div>
      </section>

      <section className="section section--cream" aria-labelledby="areas-title">
        <div className="container">
          <SectionHead
            eyebrow="Areas we serve"
            title={
              <>
                From Mississauga to <em>Milton.</em>
              </>
            }
            id="areas-title"
            lead={`One studio at ${contact.shortAddress}. Measured drive times from nearby cities.`}
            link={<TextLink href="/areas">All areas</TextLink>}
          />
          <AreasGrid />
        </div>
      </section>

      <section className="section" aria-labelledby="visit-title">
        <div className="container">
          <div className="split">
            <div className="split__body">
              <p className="eyebrow" data-reveal="">
                Visit the studio
              </p>
              <h2 className="h2" id="visit-title" data-split="">
                Find us in <em>{contact.city}.</em>
              </h2>
              <ContactBlock />
              <div className="btn-row" data-reveal="">
                <BookBtn />
                <DirBtn />
              </div>
            </div>
            <div className="split__media" data-reveal="">
              <div className="map">
                <iframe title={`Map: ${contact.businessName}, ${contact.address}`} src={mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
