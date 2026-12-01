import type { Metadata } from "next";
import Link from "next/link";
import { FaqList } from "@/components/FaqList";
import { BookBtn, CallBtn, PageHero, SectionHead } from "@/components/ui";
import { getByFamily, toSummary } from "@/data/landingPages";
import { faqJsonLd } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Frequently asked questions about Honey Bloom Beauty appointments, microshading, ombre brows, services, pricing, and location.",
  alternates: {
    canonical: "/faqs",
  },
};

export default function FaqsPage() {
  const guides = getByFamily("guide").map(toSummary);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd()) }} />
      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "FAQs", href: "/faqs" },
        ]}
        eyebrow="FAQs"
        title={
          <>
            Before you <em>glow.</em>
          </>
        }
        lead="Quick answers for appointments, services, pricing, consultations, and location details."
        actions={
          <>
            <BookBtn />
            <CallBtn cls="btn btn--ghost" />
          </>
        }
      />

      <section className="section" aria-label="Frequently asked questions">
        <div className="container">
          <FaqList />
        </div>
      </section>

      {/* The longer questions (what a treatment costs, which of two options to
          pick) are answered in full on the guide pages. This is the only place
          on the original site where they have a natural home, and without it
          the guides had no contextual route in from anywhere. */}
      {guides.length > 0 && (
        <section className="section section--cream" aria-labelledby="guides-title">
          <div className="container">
            <SectionHead
              eyebrow="Go deeper"
              title={
                <>
                  Detailed <em>guides.</em>
                </>
              }
              id="guides-title"
              lead="Longer answers to the questions that need more than a paragraph."
            />
            <div className="post-list" data-batch="">
              {guides.map((guide) => (
                <article className="post-card" key={guide.slug}>
                  <div className="post-card__body">
                    <span className="post-card__cat">Guide</span>
                    <h3 className="post-card__title">
                      <Link className="post-card__link" href={guide.pathname}>
                        {guide.h1}
                      </Link>
                    </h3>
                    <p>{guide.metaDescription}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
