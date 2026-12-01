"use client";

// Floating quick-contact buttons: WhatsApp, Call, Directions.
// Hidden at the top of the page; they fade in after 400px of scroll.
import { useEffect, useState } from "react";
import { MapPin, Phone } from "lucide-react";
import { contact, directionsUrl } from "@/lib/site";
import { WhatsAppIcon } from "@/components/ui";

export function Fab() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > 400);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <nav className={`fab${visible ? " is-visible" : ""}`} aria-label="Quick contact">
      <a className="fab__wa" href={contact.whatsAppHref} target="_blank" rel="noopener noreferrer" aria-label="Message Honey Bloom Beauty on WhatsApp">
        <WhatsAppIcon />
      </a>
      <a className="fab__call" href={contact.phoneHref} aria-label={`Call Honey Bloom Beauty, ${contact.phone}`}>
        <Phone className="icon" aria-hidden="true" />
      </a>
      <a href={directionsUrl} target="_blank" rel="noopener noreferrer" aria-label="Get directions to Honey Bloom Beauty">
        <MapPin className="icon" aria-hidden="true" />
      </a>
    </nav>
  );
}
