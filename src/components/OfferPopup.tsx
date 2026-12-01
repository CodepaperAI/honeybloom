"use client";

// New-client offer pop-up (the MK Elegance "Welcome" pattern).
// - Once per visit (sessionStorage), never in the static HTML.
// - Opens after 8 seconds or a third of the way down the page, whichever is first.
// - Not on /offers, /contact or /booking, and never over the open mobile menu.
// - Native <dialog>: Esc and the backdrop close it; focus returns to the page.
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { offers, stockPhotos, threadingRegular } from "@/lib/site";
import { claimHref, WhatsAppIcon } from "@/components/ui";

const KEY = "hb-offer-popup-seen";
const SKIP = ["/offers", "/contact", "/booking"];

export function OfferPopup() {
  const pathname = usePathname();
  const dlg = useRef<HTMLDialogElement>(null);
  const [ready, setReady] = useState(false);
  const enabled = offers.firstVisit.active || offers.threading.active;

  useEffect(() => {
    if (!enabled || SKIP.includes(pathname)) return;
    try {
      if (sessionStorage.getItem(KEY)) return;
    } catch {
      return;
    }
    let done = false;
    const open = () => {
      if (done) return;
      const d = dlg.current;
      if (!d || d.open || document.documentElement.classList.contains("menu-open") || document.querySelector("dialog[open]")) return;
      done = true;
      setReady(true);
      d.showModal();
      try {
        sessionStorage.setItem(KEY, "1");
      } catch {
        /* private mode */
      }
      cleanup();
    };
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max > 0.33) open();
    };
    const t = window.setTimeout(open, 8000);
    window.addEventListener("scroll", onScroll, { passive: true });
    function cleanup() {
      window.clearTimeout(t);
      window.removeEventListener("scroll", onScroll);
    }
    return cleanup;
  }, [pathname, enabled]);

  if (!enabled) return null;
  const f = offers.firstVisit;
  const t = offers.threading;

  return (
    <dialog className="offer-pop" ref={dlg} aria-labelledby="offer-pop-title" onClick={(e) => e.target === dlg.current && dlg.current?.close()}>
      {ready && (
        <div className="offer-pop__card">
          <div className="offer-pop__media">
            <Image src={stockPhotos.threading.src} alt="" width={640} height={800} sizes="320px" />
          </div>
          <div className="offer-pop__body">
            <p className="eyebrow">A welcome from Honey Bloom</p>
            <h2 className="offer-pop__title" id="offer-pop-title">
              {f.active ? (
                <>
                  <em>{f.percent}% off</em> your first visit
                </>
              ) : (
                <>
                  {t.item} <em>{t.price}</em>
                </>
              )}
            </h2>
            <ul className="offer-pop__list">
              {f.active && <li>{f.terms}</li>}
              {t.active && (
                <li>
                  {t.badge}: {t.item.toLowerCase()} just <b>{t.price}</b> (regular {threadingRegular()}).
                </li>
              )}
            </ul>
            <div className="btn-row">
              <a
                className="btn btn--whatsapp"
                href={claimHref(
                  f.active
                    ? `Hi Honey Bloom Beauty, I'd like to book my first visit with the ${f.percent}% new-client offer.`
                    : `Hi Honey Bloom Beauty, I'd like to book eyebrow threading at the ${t.price} offer.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => dlg.current?.close()}
              >
                <WhatsAppIcon />
                Claim on WhatsApp
              </a>
              <Link className="text-link" href="/offers" onClick={() => dlg.current?.close()}>
                Offer details
              </Link>
            </div>
          </div>
          <button className="offer-pop__close" type="button" aria-label="Close" onClick={() => dlg.current?.close()}>
            <X className="icon" aria-hidden="true" />
          </button>
        </div>
      )}
    </dialog>
  );
}
