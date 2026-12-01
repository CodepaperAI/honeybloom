import Image from "next/image";
import { BookBtn, CallBtn } from "@/components/ui";
import { studio } from "@/lib/site";

// Closing call to action on every page (rendered by the root layout).
export function CtaBand() {
  return (
    <section className="cta-band" aria-labelledby="cta-title">
      <div className="container">
        <div className="cta-band__box">
          <div className="cta-band__body" data-reveal="">
            <p className="eyebrow">By appointment</p>
            <h2 className="cta-band__title" id="cta-title">
              Plan your visit <em>today.</em>
            </h2>
            <p className="lead">
              Message on WhatsApp or call to choose a time. Every treatment starts with a short consultation about your
              goals and comfort.
            </p>
            <div className="btn-row">
              <BookBtn />
              <CallBtn />
            </div>
          </div>
          <div className="cta-band__media">
            <div className="media" data-reveal-img="">
              <Image src={studio.hello.src} alt={studio.hello.alt} width={studio.hello.w} height={studio.hello.h} sizes="(min-width: 900px) 30vw, 90vw" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
