import type { Metadata } from "next";
import { GalleryGrid } from "@/components/GalleryGrid";
import { GalleryStories } from "@/components/GalleryStories";
import { PageHero, SectionHead, TextLink } from "@/components/ui";
import { StudioVideo } from "@/components/StudioVideo";
import { contact, studio, studioVideo } from "@/lib/site";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photos and video of Honey Bloom Beauty's own treatment room at 50 Sussex Gate, Mississauga, plus brow, lash, facial, waxing, threading and henna photos.",
  alternates: {
    canonical: "/gallery",
  },
  openGraph: { images: [{ url: studio.room.src, width: studio.room.w, height: studio.room.h, alt: studio.room.alt }] },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Gallery", href: "/gallery" },
        ]}
        eyebrow="Gallery"
        title={
          <>
            Service visuals and <em>studio details.</em>
          </>
        }
        lead="Start with the studio itself: our own treatment room in Mississauga. Then brows, lashes, skin, waxing, threading, henna and makeup. Tap any photo to see it larger."
      />

      <section className="section section--tight-bottom" aria-labelledby="tour-title">
        <div className="container">
          <div className="studio-tour">
            <figure className="studio-tour__video">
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
              <p className="eyebrow">Studio tour</p>
              <h2 className="h2" id="tour-title" data-split="">
                A walk through <em>the room.</em>
              </h2>
              <p className="lead">
                A short, silent clip of the treatment room at {contact.address}: the bed, the lit mirror, the wax heaters
                and the facial equipment. This is where your appointment happens.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-label="Photo gallery">
        <div className="container">
          <GalleryGrid />
        </div>
      </section>

      <section className="section section--cream" aria-labelledby="stories-title">
        <div className="container">
          <SectionHead
            eyebrow="Treatment stories"
            title={
              <>
                A closer look at <em>popular beauty goals.</em>
              </>
            }
            id="stories-title"
            link={<TextLink href="/services">View services</TextLink>}
          />
          <GalleryStories />
        </div>
      </section>
    </>
  );
}
