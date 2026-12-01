// Shared building blocks (server-safe: no hooks, no "use client").
// Motion is added by data attributes that src/lib/motion.ts reads:
//   data-split        heading words rise out of masks
//   data-reveal       fade up (optional data-delay)
//   data-reveal-group children fade up in turn
//   data-batch        long grids, children fade up in batches
//   data-reveal-img   photo goes from blurred to sharp
//   data-parallax     banner image drifts with scroll
//   data-count        number counts up
//   data-price-list   price rows cascade in
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Mail, MapPin, Phone } from "lucide-react";
import { contact, directionsUrl, siteUrl } from "@/lib/site";

/* ---------------------------------------------------------------- icons */
export function WhatsAppIcon({ className = "icon" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export function Stars({ n = 5 }: { n?: number }) {
  return (
    <span className="stars" role="img" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: n }).map((_, i) => (
        <svg key={i} className="star" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />
        </svg>
      ))}
    </span>
  );
}

/** WhatsApp link with the message already written (used by the offer buttons). */
export function claimHref(message: string) {
  return `${contact.whatsAppHref}?text=${encodeURIComponent(message)}`;
}

/* ---------------------------------------------------------------- contact actions (icon before the label) */
type BtnProps = { cls?: string; label?: string };
export const BookBtn = ({ cls = "btn btn--whatsapp", label = "WhatsApp to book" }: BtnProps) => (
  <a className={cls} href={contact.whatsAppHref} target="_blank" rel="noopener noreferrer">
    <WhatsAppIcon />
    {label}
  </a>
);
export const CallBtn = ({ cls = "btn btn--primary", label = `Call ${contact.phone}` }: BtnProps) => (
  <a className={cls} href={contact.phoneHref}>
    <Phone className="icon" aria-hidden="true" />
    {label}
  </a>
);
export const DirBtn = ({ cls = "btn btn--ghost", label = "Get directions" }: BtnProps) => (
  <a className={cls} href={directionsUrl} target="_blank" rel="noopener noreferrer">
    <MapPin className="icon" aria-hidden="true" />
    {label}
  </a>
);
export const EmailBtn = ({ cls = "btn btn--ghost", label = "Email the studio" }: BtnProps) => (
  <a className={cls} href={`mailto:${contact.email}`}>
    <Mail className="icon" aria-hidden="true" />
    {label}
  </a>
);
export const TextLink = ({ href, children }: { href: string; children: ReactNode }) => (
  <Link className="text-link" href={href}>
    {children}
  </Link>
);

/* ---------------------------------------------------------------- headings + heroes */
export function SectionHead({
  eyebrow,
  title,
  lead,
  link,
  align = "split",
  id,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  link?: ReactNode;
  align?: "split" | "center";
  id?: string;
}) {
  return (
    <div className={`section-head section-head--${align}`}>
      <p className="eyebrow" data-reveal="">
        {eyebrow}
      </p>
      <h2 className="h2" data-split="" id={id}>
        {title}
      </h2>
      {(lead || link) && (
        <div className="section-head__aside" data-reveal="" data-delay=".12">
          {lead && <p className="lead">{lead}</p>}
          {link}
        </div>
      )}
    </div>
  );
}

export type Crumb = { name: string; href: string };

function breadcrumbLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${siteUrl}${c.href}`,
    })),
  };
}

export function PageHero({
  crumbs,
  eyebrow,
  title,
  lead,
  chips,
  media,
  actions,
  meta,
}: {
  crumbs?: Crumb[];
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  chips?: Array<{ label: string; href: string }>;
  media?: { src: string; alt: string; position?: string };
  actions?: ReactNode;
  meta?: ReactNode;
}) {
  return (
    <section className="page-hero" data-hero="">
      {crumbs && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd(crumbs)) }} />
      )}
      <div className="container">
        {crumbs && (
          <nav className="breadcrumb" aria-label="Breadcrumb" data-hero-fade="">
            <ol>
              {crumbs.map((c, i) =>
                i === crumbs.length - 1 ? (
                  <li key={c.href}>
                    <span aria-current="page">{c.name}</span>
                  </li>
                ) : (
                  <li key={c.href}>
                    <Link href={c.href}>{c.name}</Link>
                  </li>
                ),
              )}
            </ol>
          </nav>
        )}
        <p className="eyebrow" data-hero-fade="">
          {eyebrow}
        </p>
        <h1 className="h1 page-hero__title" data-hero-title="">
          {title}
        </h1>
        {lead && (
          <p className="lead" data-hero-fade="">
            {lead}
          </p>
        )}
        {meta && (
          <div className="page-hero__meta" data-hero-fade="">
            {meta}
          </div>
        )}
        {chips && (
          <div className="chips" data-hero-fade="">
            {chips.map((c) => (
              <a key={c.href} className="chip" href={c.href}>
                {c.label}
              </a>
            ))}
          </div>
        )}
        {actions && (
          <div className="btn-row" data-hero-fade="">
            {actions}
          </div>
        )}
      </div>
      {media && (
        <div className="container page-hero__media">
          <div className="media media--banner media--parallax" data-parallax="">
            <Image
              src={media.src}
              alt={media.alt}
              width={1800}
              height={1200}
              priority
              sizes="(min-width: 1360px) 1320px, 94vw"
              style={media.position ? { objectPosition: media.position } : undefined}
              data-hero-img=""
            />
          </div>
        </div>
      )}
    </section>
  );
}

/* ---------------------------------------------------------------- prices */
export type PriceRow = { name: string; price: string; href?: string | null; meta?: string };

export function PriceList({ rows, start = 1 }: { rows: PriceRow[]; start?: number }) {
  return (
    <ol className="price-list" data-price-list="">
      {rows.map((r, i) => (
        <li className="price-row" key={`${r.name}-${i}`}>
          <span className="price-row__num">{String(start + i).padStart(2, "0")}</span>
          <span className="price-row__name">
            {r.href ? <Link href={r.href}>{r.name}</Link> : r.name}
            {r.meta && <span className="price-row__meta">{r.meta}</span>}
          </span>
          <span className="price-row__price">{r.price}</span>
        </li>
      ))}
    </ol>
  );
}

export const PriceNote = () => (
  <p className="note" data-reveal="">
    Prices in CAD · some treatments are confirmed at consultation · subject to change
  </p>
);

/* ---------------------------------------------------------------- FAQ */
// Native <details>: the answers are in the server-rendered HTML (crawlable) and
// open without JavaScript. Height animates in browsers that support ::details-content.
export type Faq = { question: string; answer: ReactNode };

export function FaqItems({ items }: { items: Faq[] }) {
  return items.map((f) => (
    <details className="faq-item" key={typeof f.question === "string" ? f.question : undefined}>
      <summary>
        <span>{f.question}</span>
        <span className="faq-icon" aria-hidden="true">
          <ChevronDown />
        </span>
      </summary>
      <div className="faq-a">
        <p>{f.answer}</p>
      </div>
    </details>
  ));
}

export function FaqCols({ items }: { items: Faq[] }) {
  const half = Math.ceil(items.length / 2);
  return (
    <div className="faq-cols" data-reveal="">
      <div className="faq-col">
        <FaqItems items={items.slice(0, half)} />
      </div>
      <div className="faq-col">
        <FaqItems items={items.slice(half)} />
      </div>
    </div>
  );
}
