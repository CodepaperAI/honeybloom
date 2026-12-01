import type { Metadata, Viewport } from "next";
import Image from "next/image";
import localFont from "next/font/local";
import { CtaBand } from "@/components/CtaBand";
import { Fab } from "@/components/Fab";
import { OfferPopup } from "@/components/OfferPopup";
import { SiteEffects } from "@/components/SiteEffects";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { landingNavGroups } from "@/data/landingPages";
import { businessJsonLd, offers, siteUrl, studio, threadingRegular } from "@/lib/site";
import logoImg from "../../public/images/logo.png";
import "./globals.css";

// Fonts are self-hosted (src/app/fonts, latin subset, SIL Open Font License)
// rather than loaded with next/font/google. On Vercel the Google build-time
// fetch returned font URLs that Turbopack could not parse ("next/font/google
// queries have exactly one entry") and the build failed; local files make the
// build independent of what Google serves.
const display = localFont({
  src: [
    { path: "./fonts/abhaya-libre-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/abhaya-libre-700.woff2", weight: "700", style: "normal" },
    { path: "./fonts/abhaya-libre-800.woff2", weight: "800", style: "normal" },
  ],
  variable: "--next-font-display",
  display: "swap",
  fallback: ["Georgia", "Times New Roman", "serif"],
  adjustFontFallback: "Times New Roman",
});

// Italic accent only (the one emphasised word in the home hero headline).
// Abhaya Libre has no italic, and a browser-faked slant looks cheap.
const accent = localFont({
  src: [{ path: "./fonts/cormorant-garamond-500-italic.woff2", weight: "500", style: "italic" }],
  variable: "--next-font-accent",
  display: "swap",
  fallback: ["Georgia", "serif"],
  adjustFontFallback: "Times New Roman",
});

// Montserrat's latin file is a variable font; it covers 400–600 on its own.
const body = localFont({
  src: [{ path: "./fonts/montserrat-latin-var.woff2", weight: "400 600", style: "normal" }],
  variable: "--next-font-body",
  display: "swap",
  fallback: ["system-ui", "Segoe UI", "Arial", "sans-serif"],
});

// Before paint: "no-js" becomes "js" (motion may hide things), plus
// "return-visit" once the intro has played this session (short preloader).
const BOOT = `(function(d){var c=d.documentElement.classList;c.remove('no-js');c.add('js');try{if(sessionStorage.getItem('hb-intro-seen'))c.add('return-visit');if(sessionStorage.getItem('hb-promo-off'))c.add('promo-off')}catch(e){}})(document);`;

// The home page's Google title and snippet: the three core services, the city,
// and the live offers (they drop out by themselves when an offer is switched off).
const HOME_TITLE = "Threading, Waxing & Facials in Mississauga | Honey Bloom Beauty";
const HOME_DESCRIPTION = [
  offers.threading.active
    ? `Eyebrow threading in Mississauga now just ${offers.threading.price} (regular ${threadingRegular()}), limited time.`
    : "Eyebrow threading, waxing and facials in Mississauga.",
  offers.firstVisit.active ? `${offers.firstVisit.percent}% off your first visit.` : "",
  "Waxing, facials, lash lifts and brows at 50 Sussex Gate.",
]
  .filter(Boolean)
  .join(" ");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "Honey Bloom Beauty",
  title: {
    default: HOME_TITLE,
    template: "%s | Honey Bloom Beauty",
  },
  description: HOME_DESCRIPTION,
  keywords: [
    "eyebrow threading Mississauga",
    "threading Mississauga",
    "waxing Mississauga",
    "Brazilian wax Mississauga",
    "facials Mississauga",
    "HydraFacial Mississauga",
    "lash lift Mississauga",
    "microshading Mississauga",
    "henna Mississauga",
    "beauty salon Mississauga",
  ],
  authors: [{ name: "Honey Bloom Beauty", url: siteUrl }],
  creator: "Honey Bloom Beauty",
  publisher: "Honey Bloom Beauty",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: "/",
    siteName: "Honey Bloom Beauty",
    images: [
      {
        url: studio.room.src,
        width: studio.room.w,
        height: studio.room.h,
        alt: studio.room.alt,
      },
    ],
    locale: "en_CA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [studio.room.src],
  },
  category: "Beauty salon",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#24584f",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Service landing pages for the header dropdown. Resolved here on the server
  // so the client header only ever receives label/href pairs.
  // Threading, waxing and facials lead (the services the site is built to rank for).
  const FIRST = ["threading", "waxing", "brazilian", "facial", "hydrafacial"];
  const rank = (href: string) => {
    const i = FIRST.findIndex((k) => href.includes(k));
    return i === -1 ? FIRST.length : i;
  };
  const serviceLinks = [...(landingNavGroups().find((g) => g.title === "Services")?.links ?? [])].sort((a, b) => rank(a.href) - rank(b.href));

  return (
    // The font variables go on <html>: tokens.css reads them on :root, and a
    // variable set only on <body> leaves --font-display/--font-body invalid.
    // data-scroll-behavior: lets Next switch off the CSS smooth scrolling while it
    // moves to the top of a new page (in-page anchor links stay smooth).
    <html lang="en-CA" className={`no-js ${display.variable} ${accent.variable} ${body.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd()) }} />
        <a className="skip-link" href="#main">
          Skip to main content
        </a>
        <div className="preloader" aria-hidden="true">
          <div className="preloader__inner">
            <Image className="preloader__logo" src={logoImg} alt="" priority sizes="300px" />
            <span className="preloader__bar" />
          </div>
        </div>
        <SiteHeader serviceLinks={serviceLinks} />
        <main id="main">
          {children}
          <CtaBand />
        </main>
        <SiteFooter />
        <Fab />
        <OfferPopup />
        <SiteEffects />
      </body>
    </html>
  );
}
