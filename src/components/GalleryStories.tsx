import Image from "next/image";
import Link from "next/link";
import { galleryStories } from "@/lib/site";
import { landingPathForPhrase } from "@/data/landingPages";

// Server component — safe to import the registry. See SiteFooter.tsx.
// Each gallery story's service label links through to that treatment.

export function GalleryStories() {
  return (
    <div className="post-list" data-batch="">
      {galleryStories.map((story) => {
        const href = landingPathForPhrase(story.service);
        return (
          <article className="post-card" key={story.title}>
            <div className="media" data-reveal-img="">
              <Image src={story.image} alt={story.imageAlt} width={900} height={560} sizes="(min-width: 768px) 30vw, 92vw" />
            </div>
            <div className="post-card__body">
              <span className="post-card__cat">{story.service}</span>
              <h3 className="post-card__title">
                {href ? (
                  <Link className="post-card__link" href={href}>
                    {story.title}
                  </Link>
                ) : (
                  story.title
                )}
              </h3>
              <p>{story.description}</p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
