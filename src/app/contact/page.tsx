import type { Metadata } from "next";
import Image from "next/image";
import { CalendarCheck } from "lucide-react";
import { ContactBlock } from "@/components/ContactBlock";
import { ContactForm } from "@/components/ContactForm";
import { BookBtn, CallBtn, DirBtn, EmailBtn, PageHero } from "@/components/ui";
import { contact, mapEmbedUrl, studio } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Honey Bloom Beauty in Mississauga by WhatsApp, phone, or email for beauty salon appointments, brow services, facials, waxing, threading, tinting, and henna.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Contact", href: "/contact" },
        ]}
        eyebrow="Contact"
        title={
          <>
            Reach the studio <em>directly.</em>
          </>
        }
        lead={`Appointments can be requested by WhatsApp, phone at ${contact.phone}, or email. Please message or call before visiting to confirm availability.`}
        actions={
          <>
            <BookBtn />
            <CallBtn />
            <EmailBtn />
          </>
        }
      />

      <section className="section" aria-label="Contact details and enquiry form">
        <div className="container contact-grid">
          <div>
            <div className="appt-note" data-reveal="">
              <CalendarCheck className="icon" aria-hidden="true" />
              <div>
                <strong>By appointment only</strong>
                <p>Message or call first so we can confirm a time and the right treatment for you.</p>
              </div>
            </div>
            <ContactBlock />
            <div className="find-us" data-reveal="">
              <div className="media" data-reveal-img="">
                <Image src={studio.front.src} alt={studio.front.alt} width={studio.front.w} height={studio.front.h} sizes="(min-width: 960px) 45vw, 92vw" />
              </div>
              <h2>Find the studio</h2>
              <p className="muted">{contact.address}</p>
              <div className="btn-row">
                <DirBtn cls="btn btn--primary btn--sm" />
              </div>
            </div>
          </div>
          <div className="form-card" id="enquiry" data-reveal="">
            <h2 className="h3">Send an enquiry</h2>
            <p className="lead">Tell us which service you are interested in and we will reply with availability and any questions.</p>
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="section section--flush-top" aria-label="Map">
        <div className="container">
          <div className="map" data-reveal="">
            <iframe title={`Map: ${contact.businessName}, ${contact.address}`} src={mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </section>
    </>
  );
}
