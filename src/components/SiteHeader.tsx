"use client";

// Header, desktop dropdowns and the mobile menu.
// - Transparent with light text over the home hero, frosted ivory after 80px.
// - Slides up out of view when scrolling down past 240px, back on any scroll up.
// - Dropdowns open on mouse hover, keyboard focus and click/tap; Esc closes.
// - Mobile menu is a full-screen overlay with accordions; Esc closes.
// The service links come in as plain props from the (server) layout, so this
// client component never imports the landing-page registry.

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Gift, Phone, Scissors, X } from "lucide-react";
import { aboutNav, contact, offers, threadingRegular } from "@/lib/site";
import { BookBtn, CallBtn, DirBtn } from "@/components/ui";
import logoImg from "../../public/images/logo.png";

export type NavLinkItem = { label: string; href: string; highlight?: boolean };

/** Offer marquee above the header (MK Elegance style). Text comes from `offers`. */
function PromoBar() {
  const items = [
    offers.threading.active && (
      <>
        <Scissors className="promo-bar__icon" aria-hidden="true" />
        {offers.threading.badge}: <b>{offers.threading.item} just {offers.threading.price}</b> <s>{threadingRegular()}</s>
      </>
    ),
    offers.firstVisit.active && (
      <>
        <Gift className="promo-bar__icon" aria-hidden="true" />
        {offers.firstVisit.badge}: <b>{offers.firstVisit.percent}% off your first visit</b>
      </>
    ),
  ].filter(Boolean);
  if (!items.length) return null;
  const run = (hidden: boolean) => (
    <span className="promo-bar__run" aria-hidden={hidden || undefined}>
      {items.map((it, i) => (
        <span className="promo-bar__item" key={i}>
          {it}
          <span className="promo-bar__dot" aria-hidden="true">·</span>
        </span>
      ))}
      <span className="promo-bar__item promo-bar__terms">Conditions apply</span>
      <span className="promo-bar__dot promo-bar__gap" aria-hidden="true">·</span>
    </span>
  );
  return (
    <div className="promo-bar">
      <Link className="promo-bar__track" href="/offers" aria-label="See current offers">
        {run(false)}
        {run(true)}
        {run(true)}
      </Link>
      <button
        type="button"
        className="promo-bar__close"
        aria-label="Hide offers bar"
        onClick={() => {
          document.documentElement.classList.add("promo-off");
          try {
            sessionStorage.setItem("hb-promo-off", "1");
          } catch {
            /* private mode */
          }
        }}
      >
        <X className="icon" aria-hidden="true" />
      </button>
    </div>
  );
}
type Group = { id: string; label: string; items: NavLinkItem[] };

export function SiteHeader({ serviceLinks }: { serviceLinks: NavLinkItem[] }) {
  const pathname = usePathname();
  const overDark = pathname === "/";
  const headerRef = useRef<HTMLElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mmOpen, setMmOpen] = useState<Record<string, boolean>>({});
  const openedAt = useRef(0);
  const closeTimer = useRef<number | undefined>(undefined);

  // As in Adornn's menus: a plain "All services" first, and the one item with a
  // current offer highlighted in gold (eyebrow threading, while the $5 price runs).
  const threadingOffer = offers.threading.active;
  const groups: Group[] = [
    {
      id: "services",
      label: "Services",
      items: [
        { label: "All services", href: "/services" },
        ...serviceLinks.map((l) =>
          threadingOffer && l.href.includes("eyebrow-threading") ? { ...l, label: `${l.label} ${offers.threading.price}`, highlight: true } : l,
        ),
      ],
    },
    { id: "about", label: "About", items: aboutNav },
  ];
  const direct: NavLinkItem[] = [
    ...(offers.threading.active || offers.firstVisit.active ? [{ label: "Offers", href: "/offers", highlight: true }] : []),
    { label: "Booking", href: "/booking" },
    { label: "Contact", href: "/contact" },
  ];
  const isCurrent = (href: string) => pathname === href;
  const groupCurrent = (g: Group) => g.items.some((i) => isCurrent(i.href)) || (g.id === "services" && pathname.startsWith("/services"));

  // Scroll state: solid after 80px, hide on scroll down after 240px.
  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 80);
      if (!document.documentElement.classList.contains("menu-open")) {
        if (y > 240 && y > lastY + 4) setHidden(true);
        else if (y < lastY - 4 || y <= 240) setHidden(false);
      }
      lastY = y;
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close everything on navigation (state adjusted during render, not in an effect).
  const [navPath, setNavPath] = useState(pathname);
  if (navPath !== pathname) {
    setNavPath(pathname);
    setOpenId(null);
    setMenuOpen(false);
  }

  // Mobile menu: lock scroll via html.menu-open, focus first link, Esc closes, trap Tab.
  const closeMenu = useCallback((returnFocus: boolean) => {
    setMenuOpen(false);
    if (returnFocus) menuBtnRef.current?.focus();
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    html.classList.toggle("menu-open", menuOpen);
    if (!menuOpen) return;
    const t = window.setTimeout(() => menuRef.current?.querySelector<HTMLElement>("a, button")?.focus({ preventScroll: true }), 300);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeMenu(true);
        return;
      }
      if (e.key !== "Tab" || !menuRef.current || !menuBtnRef.current) return;
      const items = [menuBtnRef.current, ...Array.from(menuRef.current.querySelectorAll<HTMLElement>("a[href], button"))].filter(
        (el) => el.offsetParent !== null || el === menuBtnRef.current,
      );
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    const mq = window.matchMedia("(min-width: 1100px)");
    const onMq = (m: MediaQueryListEvent) => m.matches && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [menuOpen, closeMenu]);

  useEffect(() => () => document.documentElement.classList.remove("menu-open"), []);

  // Dropdowns: click outside and Esc close them.
  useEffect(() => {
    if (!openId) return;
    const onDoc = (e: MouseEvent) => {
      if (!(e.target as Element).closest?.(".nav-item")) setOpenId(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const trigger = headerRef.current?.querySelector<HTMLButtonElement>(`#nav-${openId}-btn`);
      setOpenId(null);
      trigger?.focus({ preventScroll: true });
    };
    document.addEventListener("click", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [openId]);

  const openGroup = (id: string) => {
    window.clearTimeout(closeTimer.current);
    setOpenId((cur) => {
      if (cur !== id) openedAt.current = Date.now();
      return id;
    });
  };

  const cls = ["site-header", overDark && "is-over-dark", scrolled && "is-scrolled", hidden && !menuOpen && !openId && "is-hidden"].filter(Boolean).join(" ");

  return (
    <>
      <header className={cls} ref={headerRef} onFocus={() => setHidden(false)}>
        <PromoBar />
        <div className="container site-header__inner">
          <Link className="site-header__logo" href="/" aria-label="Honey Bloom Beauty home" {...(pathname === "/" ? { "aria-current": "page" as const } : {})}>
            <Image src={logoImg} alt="Honey Bloom Beauty" priority sizes="140px" />
          </Link>

          <nav className="site-nav" aria-label="Primary">
            <ul>
              {groups.map((g) => {
                const open = openId === g.id;
                return (
                  <li
                    className={`nav-item${open ? " is-open" : ""}`}
                    key={g.id}
                    onPointerEnter={(e) => e.pointerType === "mouse" && openGroup(g.id)}
                    onPointerLeave={(e) => {
                      if (e.pointerType !== "mouse") return;
                      closeTimer.current = window.setTimeout(() => setOpenId((cur) => (cur === g.id ? null : cur)), 160);
                    }}
                    onFocus={() => openGroup(g.id)}
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpenId((cur) => (cur === g.id ? null : cur));
                    }}
                  >
                    <button
                      className={`nav-trigger${groupCurrent(g) ? " is-current" : ""}`}
                      id={`nav-${g.id}-btn`}
                      type="button"
                      aria-expanded={open}
                      aria-haspopup="true"
                      aria-controls={`nav-${g.id}`}
                      onClick={() => {
                        // A tap right after hover or focus opened it keeps it open.
                        if (open && Date.now() - openedAt.current < 400) return;
                        if (open) setOpenId(null);
                        else openGroup(g.id);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "ArrowDown") {
                          e.preventDefault();
                          openGroup(g.id);
                          window.requestAnimationFrame(() => document.querySelector<HTMLElement>(`#nav-${g.id} a`)?.focus());
                        }
                      }}
                    >
                      {g.label}
                      <ChevronDown className="chev" aria-hidden="true" />
                    </button>
                    <ul className="nav-menu" id={`nav-${g.id}`}>
                      {g.items.map((item) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            className={item.highlight ? "nav-highlight" : undefined}
                            {...(isCurrent(item.href) ? { "aria-current": "page" as const } : {})}
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              })}
              {direct.map((d) => (
                <li key={d.href}>
                  <Link className={`nav-link${d.highlight ? " nav-link--offer" : ""}`} href={d.href} {...(isCurrent(d.href) ? { "aria-current": "page" as const } : {})}>
                    {d.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-header__actions">
            <span className="header-tagline">By appointment · {contact.city}</span>
            <a className="btn btn--primary btn--sm phone-pill" href={contact.phoneHref}>
              <Phone className="icon" aria-hidden="true" />
              {contact.phone}
            </a>
            <a className="header-call" href={contact.phoneHref} aria-label={`Call ${contact.phone}`}>
              <Phone className="icon" aria-hidden="true" />
            </a>
            <button
              ref={menuBtnRef}
              className="menu-toggle"
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => (menuOpen ? closeMenu(false) : setMenuOpen(true))}
            >
              <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
              <span className="menu-toggle__bar" />
              <span className="menu-toggle__bar" />
            </button>
          </div>
        </div>
      </header>

      <nav className="mobile-menu" id="mobile-menu" aria-label="Menu" ref={menuRef} {...(!menuOpen ? { inert: true } : {})}>
        <ul className="mm-list">
          <li>
            <Link className="mm-link" href="/" {...(pathname === "/" ? { "aria-current": "page" as const } : {})}>
              Home
            </Link>
          </li>
          {groups.map((g) => {
            const open = mmOpen[g.id] ?? groupCurrent(g);
            return (
              <li key={g.id}>
                <button
                  className="mm-trigger"
                  type="button"
                  aria-expanded={open}
                  aria-controls={`mm-${g.id}`}
                  onClick={() => setMmOpen((s) => ({ ...s, [g.id]: !open }))}
                >
                  {g.label}
                  <ChevronDown className="chev" aria-hidden="true" />
                </button>
                <div className={`mm-panel${open ? " is-open" : ""}`} id={`mm-${g.id}`}>
                  <ul>
                    {g.items.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className={item.highlight ? "nav-highlight" : undefined}
                          onClick={() => setMenuOpen(false)}
                          {...(isCurrent(item.href) ? { "aria-current": "page" as const } : {})}
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
          {direct.map((d) => (
            <li key={d.href}>
              <Link className="mm-link" href={d.href} onClick={() => setMenuOpen(false)} {...(isCurrent(d.href) ? { "aria-current": "page" as const } : {})}>
                {d.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mobile-menu__foot">
          <BookBtn />
          <CallBtn />
          <DirBtn />
          <p>
            {contact.address}
            <br />
            By appointment
          </p>
        </div>
      </nav>
    </>
  );
}
