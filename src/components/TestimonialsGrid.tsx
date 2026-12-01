import Link from "next/link";
import { Quote } from "lucide-react";
import { testimonials } from "@/lib/site";
import { landingPathForPhrase } from "@/data/landingPages";
import { Stars, TextLink } from "@/components/ui";

// Server component — safe to import the registry. See SiteFooter.tsx.
//
// Reviews section: intro column (badge, heading, client initials) beside one
// large featured story and a two-column grid of story cards. The service label
// on each story links to the page for that treatment.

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

function ServiceLabel({ service }: { service: string }) {
  const href = landingPathForPhrase(service);
  return href ? <Link href={href}>{service}</Link> : <>{service}</>;
}

export function TestimonialsGrid({ limit, id = "reviews-title", more }: { limit?: number; id?: string; more?: string }) {
  const [feature, ...others] = testimonials;
  const rest = limit ? others.slice(0, limit - 1) : others;
  if (!feature) return null;

  return (
    <div className="reviews">
      <div className="reviews__intro">
        <p className="rbadge" data-reveal="">
          <span className="rbadge__mark">
            <Quote className="icon" aria-hidden="true" />
          </span>
          <span>Client stories</span>
        </p>
        <h2 className="h2 reviews__title" id={id} data-split="">
          What our <em>clients say.</em>
        </h2>
        <p className="lead" data-reveal="">
          Notes from clients after their brow, lash, skin, waxing and henna appointments.
        </p>
        <div className="reviews__people" data-reveal="">
          <span className="avatar-stack" aria-hidden="true">
            {testimonials.slice(0, 5).map((t) => (
              <span key={t.name} style={{ background: avatarColour(t.name) }}>
                {initial(t.name)}
              </span>
            ))}
          </span>
          <span>Personal care, appointment by appointment</span>
        </div>
        {more && testimonials.length > 1 + rest.length && (
          <div data-reveal="">
            <TextLink href={more}>Read every client story</TextLink>
          </div>
        )}
      </div>

      <div className="reviews__list">
        <figure className="rfeature" data-reveal="">
          <Stars />
          <blockquote className="rfeature__text">
            <p>{feature.text}</p>
          </blockquote>
          <figcaption className="rfeature__by">
            <span className="rfeature__avatar" aria-hidden="true">
              {initial(feature.name)}
            </span>
            <span className="rfeature__who">
              <strong className="rfeature__name">{feature.name}</strong>
              <span className="rfeature__meta">
                <ServiceLabel service={feature.service} />
              </span>
            </span>
          </figcaption>
        </figure>

        {rest.length > 0 && (
          <div className="rgrid" data-batch="">
            {rest.map((t) => (
              <figure className="rcard" key={`${t.name}-${t.service}`}>
                <Stars />
                <blockquote className="rcard__text">
                  <p>{t.text}</p>
                </blockquote>
                <figcaption className="rcard__by">
                  <span className="rcard__avatar" style={{ background: avatarColour(t.name) }} aria-hidden="true">
                    {initial(t.name)}
                  </span>
                  <span className="rcard__who">
                    <strong className="rcard__name">{t.name}</strong>
                    <span className="rcard__meta">
                      <ServiceLabel service={t.service} />
                    </span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
