import type { Metadata } from "next";
import { CalendarCheck, HeartHandshake, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import { BookingPlanner } from "@/components/BookingPlanner";
import { ContactBlock } from "@/components/ContactBlock";
import { BookBtn, CallBtn, EmailBtn, PageHero, SectionHead } from "@/components/ui";
import { appointmentNotes, bookingSteps, contact } from "@/lib/site";

export const metadata: Metadata = {
  title: "Booking Information",
  description:
    "Book Honey Bloom Beauty appointments by WhatsApp, phone, or email for microshading, ombre brows, lash lifts, facials, waxing, threading, tinting, and henna.",
  alternates: {
    canonical: "/booking",
  },
};

const STEP_META = [
  { title: "Choose", icon: Sparkles },
  { title: "Request", icon: MessageCircle },
  { title: "Arrive", icon: HeartHandshake },
];
const NOTE_ICONS = [CalendarCheck, HeartHandshake, ShieldCheck];

export default function BookingPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Booking", href: "/booking" },
        ]}
        eyebrow="Booking information"
        title={
          <>
            Plan your visit <em>with confidence.</em>
          </>
        }
        lead="Appointments are requested by WhatsApp, phone or email. Use WhatsApp or phone for the fastest response."
        actions={
          <>
            <BookBtn />
            <CallBtn cls="btn btn--ghost" />
          </>
        }
      />

      <section className="section" aria-labelledby="steps-title">
        <div className="container">
          <SectionHead
            eyebrow="How it works"
            title={
              <>
                Simple steps before <em>your appointment.</em>
              </>
            }
            id="steps-title"
            align="center"
          />
          <ol className="steps" data-reveal-group="">
            {bookingSteps.map((step, i) => {
              const meta = STEP_META[i] ?? STEP_META[0];
              return (
                <li className="step-card" key={step}>
                  <div className="step-card__top">
                    <span className="step-card__num" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="step-card__icon">
                      <meta.icon className="icon" aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="step-card__title">{meta.title}</h3>
                  <p className="step-card__text">{step}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="section section--cream" aria-labelledby="planner-title">
        <div className="container">
          <SectionHead
            eyebrow="Plan ahead"
            title={
              <>
                Pick a service, <em>then message us.</em>
              </>
            }
            id="planner-title"
            lead="A quick way to think through what you would like before you message. The studio confirms every time personally."
          />
          <BookingPlanner />
        </div>
      </section>

      <section className="section" aria-labelledby="notes-title">
        <div className="container">
          <SectionHead
            eyebrow="Appointment notes"
            title={
              <>
                A smoother visit starts <em>before the chair.</em>
              </>
            }
            id="notes-title"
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

      <section className="section section--cream" aria-labelledby="request-title">
        <div className="container contact-grid">
          <div>
            <p className="eyebrow" data-reveal="">
              Request an appointment
            </p>
            <h2 className="h2" id="request-title" data-split="" style={{ marginBottom: "var(--space-3)" }}>
              WhatsApp, call, or <em>email the studio.</em>
            </h2>
            <p className="lead" data-reveal="" style={{ marginBottom: "var(--space-4)" }}>
              Use WhatsApp or phone at {contact.phone} for the fastest response, or email if you want to include treatment
              questions before booking.
            </p>
            <div className="btn-row" data-reveal="">
              <BookBtn />
              <CallBtn />
              <EmailBtn />
            </div>
          </div>
          <ContactBlock />
        </div>
      </section>
    </>
  );
}
