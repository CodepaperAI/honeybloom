import Link from "next/link";
import type { ReactNode } from "react";
import { Quote } from "lucide-react";
import { testimonials, type Testimonial } from "@/lib/site";
import { landingPathForPhrase } from "@/data/landingPages";
import { TextLink } from "@/components/ui";

// Server component — safe to import the registry. See SiteFooter.tsx.
//
// Reviews section, built like the Adornn Brow Bar one: an intro column (source
// badge, heading, client initials) beside one large featured review and a
// two-column grid of review cards. Each review shows the quote first, with its
// key phrases marked in gold, then the client, the service (linked to its page),
// the month, and the Google/Facebook logo when the review has a source.
// Data and rules: `testimonials` in src/lib/site.ts.

const SOURCES = { google: "Google", facebook: "Facebook" } as const;
type Source = keyof typeof SOURCES;

const LOGO: Record<Source, ReactNode> = {
  google: (
    <svg className="logo logo--google" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  ),
  facebook: (
    <svg className="logo logo--facebook" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="11.4" fill="#fff" />
      <path
        fill="#0866FF"
        d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"
      />
    </svg>
  ),
};

const phrases = (r: Testimonial) => ([] as string[]).concat(r.highlight ?? []);

// Fail the build on bad review data rather than shipping it.
for (const [i, r] of testimonials.entries()) {
  const where = `testimonials item ${i + 1} (${r.name}) in src/lib/site.ts`;
  if (!r.name || !r.text) throw new Error(`${where}: "name" and "text" are required`);
  if (r.source === "google" && !(r.rating && r.rating >= 1 && r.rating <= 5)) throw new Error(`${where}: Google reviews need a "rating" of 1 to 5`);
  if (r.date !== undefined && !/^\d{4}-\d{2}$/.test(r.date)) throw new Error(`${where}: "date" must look like 2026-11`);
  for (const p of phrases(r)) if (!r.text.includes(p)) throw new Error(`${where}: highlight "${p}" must be copied exactly from "text"`);
}

const FEATURED = testimonials.find((r) => r.featured) ?? testimonials[0];
const OTHERS = testimonials.filter((r) => r !== FEATURED);
const PRESENT = (Object.keys(SOURCES) as Source[]).filter((s) => testimonials.some((r) => r.source === s));
const SOURCE_LABEL = PRESENT.map((s) => SOURCES[s]).join(" and ");

const AVATAR = [
  "var(--color-emerald)",
  "var(--color-plum)",
  "var(--honey-deep)",
  "var(--color-emerald-strong)",
  "var(--color-orchid)",
  "oklch(48% 0.06 134)",
];
const avatarColour = (name: string) => AVATAR[[...name].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % AVATAR.length];
const initial = (name: string) => name.trim()[0]?.toUpperCase() ?? "";
// 2026-09 -> Sep 2026
const monthYear = (d?: string) => (d ? new Date(`${d}-15T12:00:00`).toLocaleDateString("en-CA", { month: "short", year: "numeric" }) : null);

/** The review text with each highlight phrase marked (first match, reading order). */
function Highlighted({ r, cls }: { r: Testimonial; cls: string }) {
  const marks = phrases(r)
    .map((p) => ({ p, at: r.text.indexOf(p) }))
    .filter((m) => m.at >= 0)
    .sort((a, b) => a.at - b.at);
  const out: ReactNode[] = [];
  let pos = 0;
  for (const { p, at } of marks) {
    if (at < pos) continue; // overlaps an earlier highlight
    out.push(r.text.slice(pos, at), <mark key={at} className={cls}>{p}</mark>);
    pos = at + p.length;
  }
  out.push(r.text.slice(pos));
  return <>{out}</>;
}

function ServiceLabel({ service }: { service: string }) {
  const href = landingPathForPhrase(service);
  return href ? <Link href={href}>{service}</Link> : <>{service}</>;
}

function FeaturedReview({ r }: { r: Testimonial }) {
  const meta = [r.source && `${SOURCES[r.source]} review`, monthYear(r.date)].filter(Boolean).join(" · ");
  return (
    <figure className={`rfeature${r.text.length > 240 ? " rfeature--long" : ""}`} data-reveal="">
      <blockquote className="rfeature__text">
        <p>
          <Highlighted r={r} cls="rfeature__hl" />
        </p>
      </blockquote>
      <figcaption className="rfeature__by">
        <span className="rfeature__avatar" aria-hidden="true">
          {initial(r.name)}
        </span>
        <span className="rfeature__who">
          <strong className="rfeature__name">{r.name}</strong>
          <span className="rfeature__meta">
            {r.source && LOGO[r.source]}
            <span>
              <ServiceLabel service={r.service} />
              {meta && <> · {meta}</>}
            </span>
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

function ReviewCard({ r }: { r: Testimonial }) {
  return (
    <figure className="rcard">
      <blockquote className="rcard__text">
        <p>
          <Highlighted r={r} cls="rcard__hl" />
        </p>
      </blockquote>
      <figcaption className="rcard__by">
        <span className="rcard__avatar" style={{ background: avatarColour(r.name) }} aria-hidden="true">
          {initial(r.name)}
        </span>
        <span className="rcard__who">
          <strong className="rcard__name">{r.name}</strong>
          <span className="rcard__meta">
            <ServiceLabel service={r.service} />
          </span>
          {r.date && <span className="rcard__meta">{monthYear(r.date)}</span>}
        </span>
        {r.source && (
          <span className="rcard__source" title={`${SOURCES[r.source]} review`}>
            {LOGO[r.source]}
            <span className="sr-only">{SOURCES[r.source]} review</span>
          </span>
        )}
      </figcaption>
    </figure>
  );
}

// Cards sit two to a row, so pair reviews of similar length (rows end up close
// in height), keeping the original order between pairs.
function balanceRows(list: Testimonial[]) {
  const order = new Map(list.map((r, i) => [r, i]));
  const byLength = [...list].sort((a, b) => b.text.length - a.text.length);
  const pairs: Testimonial[][] = [];
  for (let i = 0; i < byLength.length; i += 2) pairs.push(byLength.slice(i, i + 2).sort((a, b) => order.get(a)! - order.get(b)!));
  return pairs.sort((a, b) => Math.min(...a.map((r) => order.get(r)!)) - Math.min(...b.map((r) => order.get(r)!))).flat();
}

export function TestimonialsGrid({ limit, id = "reviews-title", more }: { limit?: number; id?: string; more?: string }) {
  if (!FEATURED) return null;
  const rest = balanceRows(limit ? OTHERS.slice(0, limit - 1) : OTHERS);
  const shown = 1 + rest.length;

  return (
    <div className="reviews">
      <div className="reviews__intro">
        <p className="rbadge" data-reveal="">
          <span className="rbadge__logos">
            {PRESENT.length ? (
              PRESENT.map((s) => (
                <span key={s} className="rbadge__logo">
                  {LOGO[s]}
                </span>
              ))
            ) : (
              <span className="rbadge__logo rbadge__logo--quote">
                <Quote className="icon" aria-hidden="true" />
              </span>
            )}
          </span>
          <span>{PRESENT.length ? `${SOURCE_LABEL} reviews` : "Client stories"}</span>
        </p>
        <h2 className="h2 reviews__title" id={id} data-split="">
          What our <em>clients say.</em>
        </h2>
        <p className="lead" data-reveal="">
          {PRESENT.length
            ? `Word for word from our ${SOURCE_LABEL} reviews.`
            : "Notes from clients after their brow, lash, skin, waxing and henna appointments."}
        </p>
        <div className="reviews__people" data-reveal="">
          <span className="avatar-stack" aria-hidden="true">
            {[FEATURED, ...OTHERS].slice(0, 5).map((t) => (
              <span key={t.name} style={{ background: avatarColour(t.name) }}>
                {initial(t.name)}
              </span>
            ))}
          </span>
          <span>Personal care, appointment by appointment</span>
        </div>
        {more && testimonials.length > shown && (
          <div data-reveal="">
            <TextLink href={more}>See all reviews</TextLink>
          </div>
        )}
      </div>

      <div className="reviews__list">
        <FeaturedReview r={FEATURED} />
        {rest.length > 0 && (
          <div className="rgrid" data-batch="">
            {rest.map((r) => (
              <ReviewCard key={`${r.name}-${r.service}`} r={r} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
