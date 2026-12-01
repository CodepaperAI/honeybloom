import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LandingTemplate } from "@/components/landing/LandingTemplate";
import { entityLinkMap, getAreaPage, getByFamily, getRelatedSummaries } from "@/data/landingPages";
import { requireAreaTravel } from "@/data/landingPages/facts";
import { linkPage } from "@/data/landingPages/linking";
import { businessJsonLd, contact, siteUrl } from "@/lib/site";

// City pages ("near Brampton", "near Oakville", ...). This route owns <head>;
// the template is a client component and renders no metadata.

export function generateStaticParams() {
  return getByFamily("area").map((p) => ({ area: p.areaSlug! }));
}

export async function generateMetadata({ params }: { params: Promise<{ area: string }> }): Promise<Metadata> {
  const { area } = await params;
  const page = getAreaPage(area);
  if (!page) return {};
  return {
    title: { absolute: page.title },
    description: page.metaDescription,
    alternates: { canonical: page.pathname },
    openGraph: {
      title: page.title,
      description: page.metaDescription,
      url: `${siteUrl}${page.pathname}`,
      type: "website",
      images: page.images[0] ? [`${siteUrl}${page.images[0].src}`] : undefined,
    },
  };
}

export default async function AreaLandingPage({ params }: { params: Promise<{ area: string }> }) {
  const { area } = await params;
  const page = getAreaPage(area);
  if (!page) notFound();

  const linked = linkPage(page, entityLinkMap());
  const related = getRelatedSummaries(page.slug);
  const travel = requireAreaTravel(page.areaSlug!);

  // The salon is in Mississauga; the city is an area it serves. Never a second location.
  const salonLd = {
    ...businessJsonLd(),
    areaServed: [
      { "@type": "City", name: travel.areaName, containedInPlace: { "@type": "State", name: "Ontario" } },
      { "@type": "City", name: contact.city, containedInPlace: { "@type": "State", name: "Ontario" } },
    ],
  };
  const pageLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${siteUrl}${page.pathname}#webpage`,
    url: `${siteUrl}${page.pathname}`,
    name: page.h1,
    description: page.metaDescription,
    about: { "@id": `${siteUrl}/#business` },
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${siteUrl}${page.pathname}#faq`,
    mainEntity: page.faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(salonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <LandingTemplate page={page} linked={linked} related={related} />
    </>
  );
}
