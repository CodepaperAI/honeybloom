import Link from "next/link";
import { getByFamily } from "@/data/landingPages";
import { AREA_TRAVEL } from "@/data/landingPages/facts";

// Server component (imports the registry; see SiteFooter.tsx).
// One card per live city page: town, measured distance and drive time.
export function AreasGrid() {
  const pages = getByFamily("area");
  const cards = AREA_TRAVEL.map((t) => ({ t, page: pages.find((p) => p.areaSlug === t.areaSlug) })).filter(
    (c): c is { t: (typeof AREA_TRAVEL)[number]; page: NonNullable<(typeof pages)[number]> } => Boolean(c.page),
  );
  if (!cards.length) return null;
  return (
    <div className="areas-grid" data-reveal-group="">
      {cards.map(({ t, page }) => (
        <Link key={t.areaSlug} className="area-card" href={page.pathname}>
          <span className="area-card__town">Near {t.areaName}</span>
          <span className="area-card__meta">
            {t.distanceKm} km · about {t.driveMinutesLow} min via {t.mainRoads[0].replace(/^the /, "")}
          </span>
        </Link>
      ))}
    </div>
  );
}
