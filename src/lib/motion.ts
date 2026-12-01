// Motion layer: GSAP + ScrollTrigger, driven by data attributes in the markup
// (see the list at the top of src/components/ui.tsx). Ported from the Adornn
// reference effects.js, adapted to Next's client-side navigation: every call
// builds its animations inside one gsap.context, and the returned cleanup
// reverts them, so each route starts clean.
//
// Reduced motion: nothing here runs; content is simply visible.
// No JavaScript: nothing is ever hidden (hidden start states are set by script).
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const INTRO_KEY = "hb-intro-seen";
const START = "top 80%";
// 'transition' is cleared too: CSS hover transitions are off while GSAP owns an element.
const CLEAR = "transform,opacity,visibility,transition";

type WithWords = HTMLElement & { __words?: HTMLElement[] };

const $$ = <T extends Element = HTMLElement>(sel: string, ctx: ParentNode = document) => Array.from(ctx.querySelectorAll<T>(sel));
const $ = <T extends Element = HTMLElement>(sel: string, ctx: ParentNode = document) => ctx.querySelector<T>(sel);

export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function markIntroSeen() {
  try {
    sessionStorage.setItem(INTRO_KEY, "1");
  } catch {
    /* private mode */
  }
}

// Wrap every word of an element's text in a mask (keeps nested <em>/<br>).
// Runs after hydration on server-rendered, static headings only.
function splitWords(el: WithWords): HTMLElement[] {
  if (el.__words) return el.__words;
  const words: HTMLElement[] = [];
  const walk = (node: Node) => {
    Array.from(node.childNodes).forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const parts = (child.textContent ?? "").split(/(\s+)/);
        const frag = document.createDocumentFragment();
        parts.forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(" "));
            return;
          }
          const outer = document.createElement("span");
          const inner = document.createElement("span");
          outer.className = "w";
          inner.className = "w__i";
          inner.textContent = part;
          outer.appendChild(inner);
          frag.appendChild(outer);
          words.push(inner);
        });
        node.replaceChild(frag, child);
      } else if (child.nodeType === Node.ELEMENT_NODE && (child as Element).tagName !== "BR") {
        walk(child);
      }
    });
  };
  walk(el);
  el.__words = words;
  return words;
}

function own<T extends gsap.TweenTarget>(targets: T): T {
  gsap.set(targets, { transition: "none" });
  return targets;
}

function heroTimeline(hero: HTMLElement) {
  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
  const img = $<HTMLElement>("[data-hero-img]", hero);
  const title = $<WithWords>("[data-hero-title]", hero);
  const fades = $$("[data-hero-fade]", hero);
  if (img) tl.fromTo(img, { filter: "blur(18px)", scale: 1.06 }, { filter: "blur(0px)", scale: 1, duration: 1.6, ease: "power2.out", clearProps: "filter,scale" }, 0);
  if (title) tl.fromTo(splitWords(title), { yPercent: 118 }, { yPercent: 0, duration: 0.95, stagger: 0.08 }, 0.15);
  if (fades.length) tl.fromTo(fades, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, clearProps: "transform,opacity" }, "-=0.55");
  return tl;
}

/** First page load: preloader (first visit of the session) then the hero. */
function intro(firstLoad: boolean) {
  const doc = document.documentElement;
  const pre = $<HTMLElement>(".preloader");
  const hero = $<HTMLElement>("[data-hero]");
  const firstVisit = !doc.classList.contains("return-visit");
  const heroTl = hero ? heroTimeline(hero) : null; // sets hidden states immediately
  doc.classList.add("hero-ready"); // the CSS pre-hide for the hero can go now
  if (heroTl) heroTl.pause();

  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
  if (firstLoad && pre && !pre.classList.contains("is-done")) {
    pre.style.animation = "none"; // cancel the CSS failsafe
    if (firstVisit) {
      const logo = $<HTMLElement>(".preloader__logo", pre);
      const bar = $<HTMLElement>(".preloader__bar", pre);
      if (logo) tl.fromTo(logo, { opacity: 0, scale: 0.94, y: 8 }, { opacity: 1, scale: 1, y: 0, duration: 0.5 });
      if (bar) tl.fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: 0.45, ease: "power2.inOut" }, 0.1);
      tl.fromTo(pre, { clipPath: "inset(0% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.65, ease: "power3.inOut" }, 0.55);
    } else {
      tl.to(pre, { opacity: 0, duration: 0.3, ease: "power1.out" });
    }
    // Hidden by class rather than removed: React owns this node.
    tl.add(() => {
      pre.classList.add("is-done");
      gsap.set(pre, { clearProps: "all" });
    });
    if (heroTl) tl.add(() => void heroTl.play(), firstVisit ? 0.75 : 0.12);
  } else {
    pre?.classList.add("is-done");
    heroTl?.play();
  }
  markIntroSeen();
}

function scrollAnimations() {
  $$<WithWords>("[data-split]").forEach((el) => {
    gsap.fromTo(splitWords(el), { yPercent: 118 }, { yPercent: 0, duration: 0.9, ease: "power3.out", stagger: 0.06, scrollTrigger: { trigger: el, start: START, once: true } });
  });

  $$<WithWords>("[data-scrub-words]").forEach((el) => {
    gsap.fromTo(splitWords(el), { opacity: 0.2 }, { opacity: 1, stagger: 0.05, ease: "none", scrollTrigger: { trigger: el, start: "top 85%", end: "bottom 55%", scrub: 0.5 } });
  });

  $$("[data-reveal]").forEach((el) => {
    gsap.fromTo(own(el), { y: 28, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.9, ease: "power3.out", delay: Number.parseFloat(el.dataset.delay ?? "0") || 0, clearProps: CLEAR,
      scrollTrigger: { trigger: el, start: START, once: true },
    });
  });

  $$("[data-reveal-group]").forEach((group) => {
    gsap.fromTo(own(Array.from(group.children)), { y: 32, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.9, stagger: 0.1, ease: "power3.out", clearProps: CLEAR,
      scrollTrigger: { trigger: group, start: START, once: true },
    });
  });

  $$("[data-batch]").forEach((grid) => {
    const kids = Array.from(grid.children).filter((k) => !(k as HTMLElement).hidden);
    if (!kids.length) return;
    gsap.set(kids, { y: 36, opacity: 0, transition: "none" });
    ScrollTrigger.batch(kids, {
      start: "top 88%",
      once: true,
      onEnter: (batch) => {
        gsap.to(batch, { y: 0, opacity: 1, duration: 0.85, stagger: 0.08, ease: "power3.out", clearProps: CLEAR });
      },
    });
  });

  $$("[data-reveal-img]").forEach((wrap) => {
    const img = $<HTMLImageElement>("img", wrap);
    if (!img) return;
    gsap.fromTo(own(img), { filter: "blur(14px)", scale: 1.12 }, {
      filter: "blur(0px)", scale: 1, duration: 1.3, ease: "power3.out", clearProps: "filter,transform,scale,transition",
      scrollTrigger: { trigger: wrap, start: "top 85%", once: true },
    });
  });

  $$("[data-curtain]").forEach((wrap) => {
    const r = window.getComputedStyle(wrap).borderTopLeftRadius || "0px";
    gsap.fromTo(wrap, { clipPath: `inset(100% 0% 0% 0% round ${r})` }, {
      clipPath: `inset(0% 0% 0% 0% round ${r})`, duration: 1.2, ease: "power3.inOut", clearProps: "clipPath",
      scrollTrigger: { trigger: wrap, start: "top 85%", once: true },
    });
  });

  $$("[data-parallax]").forEach((wrap) => {
    const img = $<HTMLImageElement>("img", wrap);
    if (!img) return;
    gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: wrap, start: "top bottom", end: "bottom top", scrub: 0.8 } });
  });

  $$("[data-count]").forEach((el) => {
    const target = Number.parseFloat(el.dataset.count ?? "0") || 0;
    const decimals = Number.parseInt(el.dataset.decimals ?? "0", 10);
    const counter = { v: 0 };
    const final = el.textContent;
    el.textContent = (0).toFixed(decimals);
    gsap.to(counter, {
      v: target, duration: 1.8, ease: "power2.out",
      onUpdate: () => { el.textContent = decimals ? counter.v.toFixed(decimals) : String(Math.round(counter.v)); },
      onComplete: () => { el.textContent = final; },
      scrollTrigger: { trigger: el, start: "top 85%", once: true },
    });
  });

  $$("[data-price-list]").forEach((list) => {
    const rows = $$(".price-row", list);
    const tl = gsap.timeline({ scrollTrigger: { trigger: list, start: START, once: true } });
    rows.forEach((row, i) => {
      const price = $<HTMLElement>(".price-row__price", row);
      tl.fromTo(own(row), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out", clearProps: CLEAR }, i * 0.09);
      if (price) tl.fromTo(own(price), { x: 40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.7, ease: "power3.out", clearProps: CLEAR }, i * 0.09 + 0.12);
    });
  });

  // Full-bleed quote: Ken Burns on the photo (CSS), smoothed parallax on its
  // wrapper and a one-time text reveal. Nothing is pinned.
  $$("[data-kenburns]").forEach((sec) => {
    const bg = $<HTMLElement>(".quote-band__bg", sec);
    const text = $<WithWords>(".quote-band__text", sec);
    const extras = $$("[data-quote-fade]", sec);
    if (bg) gsap.fromTo(bg, { yPercent: -5 }, { yPercent: 5, ease: "none", scrollTrigger: { trigger: sec, start: "top bottom", end: "bottom top", scrub: 0.8 } });
    const tl = gsap.timeline({ scrollTrigger: { trigger: sec, start: "top 65%", once: true } });
    if (extras[0]) tl.fromTo(own(extras[0]), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", clearProps: CLEAR }, 0);
    if (text) tl.fromTo(splitWords(text), { yPercent: 118 }, { yPercent: 0, duration: 1, stagger: 0.07, ease: "power3.out" }, 0.1);
    if (extras[1]) tl.fromTo(own(extras[1]), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", clearProps: CLEAR }, 0.6);
  });
}

// Keyboard users: if focus lands inside content that has not animated in yet,
// finish its reveal at once so the focused element is never invisible.
function onFocusIn(e: FocusEvent) {
  const target = e.target as Node;
  ScrollTrigger.getAll().forEach((st) => {
    const trg = st.trigger as Element | undefined;
    if (!st.vars.scrub && st.animation && trg?.contains?.(target) && st.animation.progress() < 1) st.animation.progress(1);
  });
  for (let el = target as HTMLElement | null; el && el !== document.body; el = el.parentElement) {
    if (el.style && el.style.opacity !== "" && Number.parseFloat(el.style.opacity) < 1) gsap.set(el, { opacity: 1, x: 0, y: 0 });
  }
}

let registered = false;

/** Build every animation on the current page. Returns a cleanup for route changes. */
export function initMotion({ firstLoad }: { firstLoad: boolean }): () => void {
  if (!registered) {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
  const ctx = gsap.context(() => {
    intro(firstLoad);
    scrollAnimations();
  });

  const refresh = () => ScrollTrigger.refresh();
  const t = window.setTimeout(refresh, 0);
  if (document.readyState !== "complete") window.addEventListener("load", refresh, { once: true });
  document.addEventListener("focusin", onFocusIn);
  // <details> answers change the page height; keep later triggers in place.
  const onToggle = () => window.setTimeout(refresh, 520);
  document.addEventListener("toggle", onToggle, true);

  return () => {
    window.clearTimeout(t);
    window.removeEventListener("load", refresh);
    document.removeEventListener("focusin", onFocusIn);
    document.removeEventListener("toggle", onToggle, true);
    ctx.revert();
  };
}

/** Magnetic buttons on fine pointers (delegated, so new pages need no setup). */
export function initMagnetic(): () => void {
  if (prefersReducedMotion() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return () => {};
  let current: HTMLElement | null = null;
  const reset = (btn: HTMLElement | null) => {
    if (!btn) return;
    btn.style.setProperty("--mx", "0px");
    btn.style.setProperty("--my", "0px");
  };
  const onMove = (e: PointerEvent) => {
    const btn = (e.target as Element).closest?.<HTMLElement>(".btn") ?? null;
    if (btn !== current) {
      reset(current);
      current = btn;
    }
    if (!btn) return;
    const r = btn.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) / (r.width / 2);
    const y = (e.clientY - r.top - r.height / 2) / (r.height / 2);
    btn.style.setProperty("--mx", `${(x * 6).toFixed(2)}px`);
    btn.style.setProperty("--my", `${(y * 4).toFixed(2)}px`);
  };
  document.addEventListener("pointermove", onMove, { passive: true });
  return () => {
    document.removeEventListener("pointermove", onMove);
    reset(current);
  };
}
