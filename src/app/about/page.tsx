import type { Metadata } from "next";
import Image from "next/image";
import { BookBtn, PageHero, SectionHead, TextLink } from "@/components/ui";
import { appointmentNotes, contact, menuGroups, promises, stockPhotos, studio } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Honey Bloom Beauty, a professional Mississauga beauty salon and medical esthetician studio led by our Lead Esthetician & Founder.",
  alternates: {
    canonical: "/about",
  },
};

const VALUES = [...promises, appointmentNotes[2]];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "About", href: "/about" },
        ]}
        eyebrow="About Honey Bloom Beauty"
        title={
          <>
            A personal studio for <em>brows, lashes and skin.</em>
          </>
        }
        lead={`Led by our ${contact.owner}, Honey Bloom Beauty is a professional beauty salon and medical esthetician studio in ${contact.city}.`}
        media={{ src: studio.room.src, alt: studio.room.alt }}
      />

      <section className="section" aria-labelledby="story-title">
        <div className="container split">
          <div className="split__body">
            <p className="eyebrow" data-reveal="">
              Founder
            </p>
            <h2 className="h2" id="story-title" data-split="">
              Led by our <em>{contact.owner}.</em>
            </h2>
            <p className="lead" data-reveal="">
              The studio is built for clients who want quality beauty services, professional expertise, and long-lasting
              results without feeling rushed. Every treatment starts with attention to the client: their comfort, goals,
              routine, and natural features.
            </p>
            <p className="lead" data-reveal="">
              Honey Bloom Beauty caters primarily to women seeking beauty maintenance, brow and lash enhancements,
              skincare treatments, and self-care services in a welcoming salon environment.
            </p>
            <div className="btn-row" data-reveal="">
              <BookBtn />
              <TextLink href="/services">Explore services</TextLink>
            </div>
          </div>
          <div className="split__media">
            <div className="media media--portrait" data-curtain="">
              <Image src={studio.portrait.src} alt={studio.portrait.alt} width={studio.portrait.w} height={studio.portrait.h} sizes="(min-width: 900px) 45vw, 92vw" />
            </div>
          </div>
        </div>
      </section>

      <section className="section section--cream" aria-labelledby="approach-title">
        <div className="container split split--reverse">
          <div className="split__body">
            <p className="eyebrow" data-reveal="">
              Our approach
            </p>
            <h2 className="h2" id="approach-title" data-split="">
              Enhancement that stays <em>naturally yours.</em>
            </h2>
            <p className="lead" data-reveal="">
              Each appointment starts with your brow shape, skin goals, preferred finish, and comfort level. The studio
              focuses on beauty enhancement without losing what makes your features naturally yours.
            </p>
            <ul className="ticks" data-reveal-group="" style={{ marginTop: "var(--space-3)" }}>
              {menuGroups.map((g) => (
                <li key={g.title}>{g.title}</li>
              ))}
            </ul>
          </div>
          <div className="split__media">
            <div className="media media--landscape" data-reveal-img="">
              <Image src={stockPhotos.brow.src} alt={stockPhotos.brow.alt} width={1200} height={750} sizes="(min-width: 900px) 45vw, 92vw" />
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="values-title">
        <div className="container">
          <SectionHead
            eyebrow="What clients can expect"
            title={
              <>
                Warm, precise and <em>personal.</em>
              </>
            }
            id="values-title"
            lead="The studio experience is shaped around comfort, clarity, aftercare and practical service guidance."
          />
          <div className="values" data-reveal-group="">
            {VALUES.map((v, i) => (
              <div className="value" key={v.title}>
                <span className="value__num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
