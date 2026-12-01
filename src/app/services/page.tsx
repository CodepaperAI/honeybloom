import type { Metadata } from "next";
import { CalendarCheck, HeartHandshake, ShieldCheck } from "lucide-react";
import { PricingMenu } from "@/components/PricingMenu";
import { ServiceDetails } from "@/components/ServiceDetails";
import { BookBtn, CallBtn, PageHero, SectionHead } from "@/components/ui";
import { appointmentNotes, services, siteUrl, stockPhotos } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services & Pricing",
  description:
    "Explore Honey Bloom Beauty services including microshading, ombre brows, lash lifts, facials, waxing, threading, tinting, henna, and beauty consultations.",
  alternates: {
    canonical: "/services",
  },
};

const servicesJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "@id": `${siteUrl}/services#service-menu`,
  name: "Honey Bloom Beauty services",
  itemListElement: services.map((service, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Service",
      name: service.title,
      description: service.text,
    },
  })),
};

const NOTE_ICONS = [CalendarCheck, HeartHandshake, ShieldCheck];

export default function ServicesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }} />

      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Services", href: "/services" },
        ]}
        eyebrow="Services and pricing"
        title={
          <>
            Beauty treatments with a <em>precise, personal touch.</em>
          </>
        }
        lead="Brows, lashes, skin, waxing, threading, tinting, henna and makeup. Every treatment begins with a consultation, and every price is listed."
        chips={[
          { label: "Treatments", href: "#treatments" },
          { label: "Full menu", href: "#menu" },
          { label: "Good to know", href: "#notes" },
        ]}
        media={{ ...stockPhotos.threading, position: "50% 40%" }}
      />

      <section className="section" id="treatments" aria-label="Treatments">
        <div className="container">
          <ServiceDetails />
        </div>
      </section>

      <section className="section section--cream" id="menu" aria-labelledby="menu-title">
        <div className="container">
          <SectionHead
            eyebrow="Menu"
            title={
              <>
                The complete <em>price list.</em>
              </>
            }
            id="menu-title"
            lead="Prices are based on the Honey Bloom Beauty menu and may vary by treatment needs or design detail."
            link={
              <div className="btn-row">
                <BookBtn cls="btn btn--whatsapp btn--sm" />
                <CallBtn cls="btn btn--ghost btn--sm" label="Call" />
              </div>
            }
          />
          <PricingMenu />
        </div>
      </section>

      <section className="section" id="notes" aria-labelledby="notes-title">
        <div className="container">
          <SectionHead
            eyebrow="Good to know"
            title={
              <>
                A smoother visit starts <em>before the chair.</em>
              </>
            }
            id="notes-title"
            align="center"
          />
          <div className="info-cards" data-reveal-group="">
            {appointmentNotes.map((note, i) => {
              const Icon = NOTE_ICONS[i % NOTE_ICONS.length];
              return (
                <article className="info-card" key={note.title}>
                  <Icon className="icon" aria-hidden="true" />
                  <h3>{note.title}</h3>
                  <p>{note.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
