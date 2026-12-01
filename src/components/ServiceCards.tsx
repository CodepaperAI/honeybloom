import Image from "next/image";
import Link from "next/link";
import { servicePrice, services } from "@/lib/site";
import { landingPathForService } from "@/data/landingPages";

// Server component — safe to import the registry here. See SiteFooter.tsx.
//
// Service card: photo, name and price on one line, short description and a
// "Details and pricing" link. The whole card is clickable (stretched link).
//   layout="row":  home strip (horizontal scroller on phones, 3 columns on desktop)
//   layout="grid": 3-column grid

export function ServiceCards({ limit, layout = "row" }: { limit?: number; layout?: "row" | "grid" }) {
  const sizes = layout === "row" ? "(min-width: 1100px) 30vw, (min-width: 640px) 42vw, 74vw" : "(min-width: 1024px) 30vw, (min-width: 560px) 46vw, 92vw";
  return (
    <div className={layout === "row" ? "svc-row" : "svc-grid svc-grid--3"} {...(layout === "row" ? { "data-reveal-group": "" } : { "data-batch": "" })}>
      {services.slice(0, limit).map((service) => {
        // Null while a landing page is held, so no dead link is rendered.
        const href = landingPathForService(service.title) ?? "/services#treatments";
        return (
          <article className="svc-card" key={service.title}>
            <div className="media" data-reveal-img="">
              {service.tag && <span className="svc-card__tag">{service.tag}</span>}
              <Image src={service.image} alt={service.imageAlt} width={900} height={1200} sizes={sizes} />
            </div>
            <div className="svc-card__top">
              <h3 className="svc-card__name">{service.title}</h3>
              <span className="svc-card__price">{servicePrice[service.title]}</span>
            </div>
            <p className="svc-card__desc">{service.text}</p>
            <Link className="svc-card__link" href={href}>
              Details and pricing<span className="sr-only"> for {service.title}</span>
            </Link>
          </article>
        );
      })}
    </div>
  );
}
