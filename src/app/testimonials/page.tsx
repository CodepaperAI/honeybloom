import type { Metadata } from "next";
import Image from "next/image";
import { TestimonialsGrid } from "@/components/TestimonialsGrid";
import { BookBtn, EmailBtn, PageHero, SectionHead } from "@/components/ui";
import { promises, stockPhotos } from "@/lib/site";

export const metadata: Metadata = {
  title: "Testimonials",
  description:
    "Honey Bloom Beauty client testimonials for brows, lash lift, facial treatments, threading, waxing, and henna services.",
  alternates: {
    canonical: "/testimonials",
  },
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Client stories", href: "/testimonials" },
        ]}
        eyebrow="Testimonials"
        title={
          <>
            Client feedback, <em>handled with care.</em>
          </>
        }
        lead="What clients say after their brow, lash, facial, threading, waxing and henna appointments."
      />

      <section className="section" aria-labelledby="reviews-title">
        <div className="container">
          <TestimonialsGrid id="reviews-title" />
        </div>
      </section>

      <section className="section section--cream" aria-labelledby="promise-title">
        <div className="container">
          <SectionHead
            eyebrow="Client care promise"
            title={
              <>
                What the experience is <em>built around.</em>
              </>
            }
            id="promise-title"
          />
          <div className="values values--3" data-reveal-group="">
            {promises.map((p, i) => (
              <div className="value" key={p.title}>
                <span className="value__num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="share-title">
        <div className="container split">
          <div className="split__body">
            <p className="eyebrow" data-reveal="">
              Share your experience
            </p>
            <h2 className="h2" id="share-title" data-split="">
              Loved your <em>appointment?</em>
            </h2>
            <p className="lead" data-reveal="">
              Loved your brows, lashes, facial, threading, waxing, or henna appointment? Send a note to the studio so your
              experience can help future clients choose the right service.
            </p>
            <div className="btn-row" data-reveal="">
              <BookBtn label="Send a WhatsApp note" />
              <EmailBtn />
            </div>
          </div>
          <div className="split__media">
            <div className="media media--landscape" data-reveal-img="">
              <Image src={stockPhotos.lashes.src} alt={stockPhotos.lashes.alt} width={1024} height={683} sizes="(min-width: 900px) 45vw, 92vw" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
