import Image from "next/image";
import Link from "next/link";
import { servicePrice, services } from "@/lib/site";
import { landingPathForService } from "@/data/landingPages";
import { BookBtn, CallBtn } from "@/components/ui";

// Server component. Importing the landing-page registry is safe here for that
// reason — see the note in SiteFooter.tsx.
//
// One full section per service: sticky photo, number + eyebrow, title with
// price, lead, meta row, "Best for" list and booking buttons. Photo side
// alternates from 960px.

const slug = (s: string) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export function ServiceDetails() {
  return (
    <div className="details">
      {services.map((service, i) => {
        // Contextual link into the detailed landing page; null while a page is
        // held, so nothing renders a dead link.
        const href = landingPathForService(service.title);
        const id = slug(service.title);
        return (
          <article className="detail" id={id} aria-labelledby={`${id}-title`} key={service.title}>
            <div className="detail__media">
              <div className="media media--portrait" data-reveal-img="">
                <Image src={service.image} alt={service.imageAlt} width={900} height={1125} sizes="(min-width: 960px) 38vw, 92vw" />
              </div>
            </div>
            <div className="detail__body">
              <p className="eyebrow" data-reveal="">
                {String(i + 1).padStart(2, "0")} · Treatment
              </p>
              {service.tag && (
                <span className="detail__tag" data-reveal="">
                  {service.tag}
                </span>
              )}
              <div className="detail__head" data-reveal="">
                <h2 className="detail__title" id={`${id}-title`}>
                  {service.title}
                </h2>
                <span className="detail__price">{servicePrice[service.title]}</span>
              </div>
              <p className="lead" data-reveal="">
                {service.text}
              </p>
              <dl className="detail__meta" data-reveal="">
                <div>
                  <dt>Timing</dt>
                  <dd>{service.time}</dd>
                </div>
                <div>
                  <dt>Booking</dt>
                  <dd>By appointment</dd>
                </div>
              </dl>
              <div className="detail__lists" data-reveal-group="">
                <div>
                  <h3>Best for</h3>
                  <ul className="ticks">
                    {service.bestFor.split(",").map((t) => (
                      <li key={t}>{t.trim()}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3>Every visit includes</h3>
                  <ul className="ticks">
                    <li>A consultation before treatment</li>
                    <li>Care matched to your skin and comfort</li>
                    <li>Simple aftercare guidance</li>
                  </ul>
                </div>
              </div>
              <div className="btn-row" data-reveal="">
                <BookBtn />
                {href ? (
                  <Link className="btn btn--ghost" href={href}>
                    Details and pricing
                  </Link>
                ) : (
                  <CallBtn cls="btn btn--ghost" />
                )}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
