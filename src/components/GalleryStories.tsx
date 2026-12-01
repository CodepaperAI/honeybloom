import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { galleryStories } from "@/lib/site";
import { landingPathForPhrase, landingPathForService } from "@/data/landingPages";

// Server component — safe to import the registry. See SiteFooter.tsx.
//
// Every story card links to its treatment (the whole card is clickable), resolved
// in this order:
//   1. the landing page whose phrase appears in the card's service label
//   2. the landing page mapped to the matching services card (`serviceTitle`)
//   3. that service's section on /services, so a held page never means no link

// Same id rule as ServiceDetails, so the /services anchors match.
const slug = (s: string) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const storyHref = (story: { service: string; serviceTitle: string }) =>
  landingPathForPhrase(story.service) ?? landingPathForService(story.serviceTitle) ?? `/services#${slug(story.serviceTitle)}`;

export function GalleryStories() {
  return (
    <div className="post-list" data-batch="">
      {galleryStories.map((story) => {
        const href = storyHref(story);
        return (
          <article className="post-card" key={story.title}>
            <div className="media" data-reveal-img="">
              <Image src={story.image} alt={story.imageAlt} width={900} height={560} sizes="(min-width: 768px) 30vw, 92vw" />
            </div>
            <div className="post-card__body">
              <span className="post-card__cat">{story.service}</span>
              <h3 className="post-card__title">
                <Link className="post-card__link" href={href}>
                  {story.title}
                </Link>
              </h3>
              <p>{story.description}</p>
              {/* Visible cue only; the title link above covers the whole card. */}
              <span className="post-card__more" aria-hidden="true">
                {story.linkLabel}
                <ArrowRight className="icon" />
              </span>
            </div>
          </article>
        );
      })}
    </div>
  );
}
