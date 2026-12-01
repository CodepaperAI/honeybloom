import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { aboutNav, contact, directionsUrl } from "@/lib/site";
import { landingNavGroups } from "@/data/landingPages";
import { FooterLandingLinks } from "@/components/FooterLandingLinks";
import { WhatsAppIcon } from "@/components/ui";
import logoImg from "../../public/images/logo.png";

// SERVER COMPONENT — it must stay one.
//
// This renders in the root layout, so it is on every page. It imports the
// landing-page registry to build its link columns; that is safe only because
// nothing here runs on the client. Adding "use client" to this file would ship
// every landing-page record — all long-form copy, every FAQ — into the JS
// bundle of every page on the site.

export function SiteFooter() {
  const groups = landingNavGroups();
  const serviceGroup = groups.find((g) => g.title === "Services");
  const otherGroups = groups.filter((g) => g.title !== "Services");
  const explore = [
    { label: "Services and pricing", href: "/services" },
    ...aboutNav,
    { label: "Booking information", href: "/booking" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="footer-brand__logo" aria-label="Honey Bloom Beauty home">
              <Image src={logoImg} alt="Honey Bloom Beauty" sizes="140px" />
            </Link>
            <p>
              Professional beauty care in {contact.city}: brow artistry, skincare, lashes, waxing, threading, tinting,
              henna and makeup.
            </p>
            <div className="socials">
              <a className="social" href={contact.whatsAppHref} target="_blank" rel="noopener noreferrer" aria-label="Message Honey Bloom Beauty on WhatsApp">
                <WhatsAppIcon />
              </a>
              <a className="social" href={contact.phoneHref} aria-label={`Call Honey Bloom Beauty at ${contact.phone}`}>
                <Phone className="icon" aria-hidden="true" />
              </a>
              <a className="social" href={`mailto:${contact.email}`} aria-label="Email Honey Bloom Beauty">
                <Mail className="icon" aria-hidden="true" />
              </a>
              <a className="social" href={directionsUrl} target="_blank" rel="noopener noreferrer" aria-label="Get directions to Honey Bloom Beauty">
                <MapPin className="icon" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Resolved on the server; only label/href pairs cross into the client
              component, never the registry itself. */}
          {serviceGroup ? (
            <FooterLandingLinks groups={[serviceGroup]} />
          ) : (
            <div />
          )}

          <nav aria-label="Footer explore">
            <h2 className="footer-title">Explore</h2>
            <ul className="footer-links">
              {explore.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-visit">
            <h2 className="footer-title">Visit the studio</h2>
            <address>
              <strong>{contact.businessName}</strong>
              <br />
              {contact.shortAddress}
              <br />
              {contact.city}, {contact.region} {contact.postalCode}
              <br />
              <a href={contact.phoneHref}>{contact.phone}</a>
              <br />
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </address>
            <p className="footer-hours">By appointment only</p>
            {otherGroups.length > 0 && <FooterLandingLinks groups={otherGroups} />}
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © <span data-year="">{new Date().getFullYear()}</span> {contact.businessName} · {contact.city}, {contact.region}
          </p>
          <nav aria-label="Footer quick links">
            <Link href="/booking">Book</Link>
            <Link href="/faqs">FAQs</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
