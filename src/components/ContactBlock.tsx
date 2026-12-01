import { contact, directionsUrl } from "@/lib/site";

// Label | value list of the studio's contact details.
export function ContactBlock() {
  return (
    <dl className="info-list" aria-label="Honey Bloom Beauty contact details" data-reveal="">
      <div className="info-item">
        <dt>Phone</dt>
        <dd>
          <a href={contact.phoneHref}>{contact.phone}</a>
        </dd>
      </div>
      <div className="info-item">
        <dt>WhatsApp</dt>
        <dd>
          <a href={contact.whatsAppHref} target="_blank" rel="noopener noreferrer">
            Message {contact.phone}
          </a>
        </dd>
      </div>
      <div className="info-item">
        <dt>Email</dt>
        <dd>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </dd>
      </div>
      <div className="info-item">
        <dt>Studio</dt>
        <dd>
          <a href={directionsUrl} target="_blank" rel="noopener noreferrer">
            {contact.address}
          </a>
        </dd>
      </div>
      <div className="info-item">
        <dt>Hours</dt>
        <dd>By appointment. Please message or call before visiting.</dd>
      </div>
    </dl>
  );
}
