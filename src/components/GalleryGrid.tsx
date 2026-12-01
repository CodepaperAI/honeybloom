"use client";

// Masonry gallery with filter chips and a native <dialog> lightbox
// (Previous / Next, arrow keys, Esc or backdrop click to close).
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { studio } from "@/lib/site";

type Cat = "studio" | "brows" | "lashes" | "skin" | "waxing" | "henna";

const FILTERS: Array<{ id: "all" | Cat; label: string }> = [
  { id: "all", label: "All" },
  { id: "studio", label: "The studio" },
  { id: "brows", label: "Brows" },
  { id: "lashes", label: "Lashes" },
  { id: "skin", label: "Skin" },
  { id: "waxing", label: "Waxing and threading" },
  { id: "henna", label: "Henna and makeup" },
];

// Only photos that have been opened and verified (src/data/landingPages/images.ts).
// Captions describe what the photo shows; none is presented as a before/after.
// Client photos: add them to public/images and list them here (real width/height).
const room = (p: { src: string; alt: string; w: number; h: number }, caption: string) => ({ src: p.src, alt: p.alt, caption, width: p.w, height: p.h, cat: "studio" as const });

const galleryItems: Array<{ src: string; alt: string; caption: string; width: number; height: number; cat: Cat }> = [
  // The studio's own treatment room (first-party photos, 2026-12-01).
  room(studio.portrait, "The treatment room"),
  room(studio.station, "Wax heaters and facial equipment"),
  room(studio.room, "Private treatment room"),
  room(studio.bedPortrait, "Treatment bed and lamp"),
  room(studio.hello, "Hello, beautiful"),
  room(studio.front, "The room from the door"),
  room(studio.bedWindow, "Natural light from the window"),
  room(studio.lamp, "Lamp for close brow work"),
  { src: "/images/stock-threading.webp", alt: "Facial threading in progress, cotton thread held taut across a reclined client's brow area", caption: "Eyebrow threading", width: 1400, height: 2100, cat: "waxing" },
  { src: "/images/lash_lift_purple.jpg", alt: "Lash lift in progress with a purple silicone shield and under-eye pads, lashes being combed upward", caption: "Lash lift in progress", width: 1024, height: 683, cat: "lashes" },
  { src: "/images/nufree_wax.png", alt: "Warm amber wax being applied along a client's forearm with a wooden spatula", caption: "Arm waxing", width: 1024, height: 1024, cat: "waxing" },
  { src: "/images/stock-facial-massage.webp", alt: "Facial treatment with a warm towel being pressed over a client's cheeks and jaw", caption: "Warm-towel facial step", width: 1400, height: 2097, cat: "skin" },
  { src: "/images/henna_new.jpg", alt: "Detailed bridal mehndi henna covering both hands and forearms, worn with bridal jewellery", caption: "Bridal mehndi", width: 800, height: 1000, cat: "henna" },
  { src: "/images/stock-brow-styling.webp", alt: "Eyebrow shaping with tweezers on a reclined client, brow line being cleaned up", caption: "Brow shaping", width: 1400, height: 933, cat: "brows" },
  { src: "/images/gallery_waxing.png", alt: "Warm amber wax being spread along a client's lower leg with a wooden spatula in a treatment room", caption: "Leg waxing", width: 1024, height: 1024, cat: "waxing" },
  { src: "/images/stock-hero-facial.webp", alt: "Client in a white robe and towel wrap relaxing with a clay face mask applied", caption: "Clay mask facial", width: 1800, height: 2400, cat: "skin" },
  { src: "/images/stock-henna-application.webp", alt: "Henna cone applying a floral design to the back of a hand, artist and client seated together", caption: "Henna application", width: 1400, height: 2100, cat: "henna" },
  { src: "/images/makeup_service.jpg", alt: "Makeup artist applying eye makeup to a bride in traditional South Asian bridal jewellery", caption: "Bridal makeup application", width: 1024, height: 576, cat: "henna" },
  { src: "/images/bridal_makeup_gallery.jpg", alt: "Finished bridal makeup look with soft glowing skin, defined eyes, tiara and veil", caption: "Finished bridal makeup", width: 574, height: 1024, cat: "henna" },
];

export function GalleryGrid() {
  const [filter, setFilter] = useState<"all" | Cat>("all");
  const [current, setCurrent] = useState(0);
  const dlg = useRef<HTMLDialogElement>(null);
  const visible = galleryItems.filter((it) => filter === "all" || it.cat === filter);
  const shown = visible[current] ?? visible[0];

  const step = (d: number) => setCurrent((c) => (c + d + visible.length) % visible.length);

  useEffect(() => {
    // Filtering changes the page height; keep later scroll triggers in place.
    import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => ScrollTrigger.refresh()).catch(() => {});
  }, [filter]);

  return (
    <>
      <div className="chips gallery-filters" role="group" aria-label="Filter the gallery" data-reveal="">
        {FILTERS.map((f) => (
          <button key={f.id} className="chip" type="button" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
            {f.label}
          </button>
        ))}
      </div>

      <div className="gallery">
        {galleryItems.map((item) => {
          const idx = visible.indexOf(item);
          return (
            <button
              type="button"
              className="gallery__item"
              key={item.src}
              hidden={idx === -1}
              onClick={() => {
                setCurrent(idx);
                dlg.current?.showModal();
              }}
              aria-label={`Open photo: ${item.caption}`}
            >
              <Image src={item.src} alt={item.alt} width={item.width} height={item.height} sizes="(min-width: 1200px) 24vw, (min-width: 768px) 31vw, 47vw" />
              <span className="gallery__cap">{item.caption}</span>
            </button>
          );
        })}
      </div>

      <dialog
        className="lightbox"
        ref={dlg}
        aria-label="Photo viewer"
        onClick={(e) => e.target === dlg.current && dlg.current?.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
      >
        {shown && (
          <figure>
            <Image src={shown.src} alt={shown.alt} width={shown.width} height={shown.height} sizes="(min-width: 1100px) 1100px, 100vw" />
            <figcaption>{shown.caption}</figcaption>
          </figure>
        )}
        <button className="lightbox__close" type="button" aria-label="Close" onClick={() => dlg.current?.close()}>
          <X className="icon" aria-hidden="true" />
        </button>
        <div className="lightbox__nav">
          <button className="btn btn--light btn--sm" type="button" onClick={() => step(-1)}>
            Previous
          </button>
          <button className="btn btn--light btn--sm" type="button" onClick={() => step(1)}>
            Next
          </button>
        </div>
      </dialog>
    </>
  );
}
