import type { Metadata } from "next";
import { AreasGrid } from "@/components/AreasGrid";
import { BookBtn, DirBtn, PageHero, SectionHead } from "@/components/ui";
import { AREA_TRAVEL } from "@/data/landingPages/facts";
import { contact, mapEmbedUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Areas We Serve",
  description: `Honey Bloom Beauty is in Mississauga at ${contact.shortAddress}. Measured drive times for clients coming from ${AREA_TRAVEL.map((a) => a.areaName).join(", ")}.`,
  alternates: { canonical: "/areas" },
};

export default function AreasPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Areas we serve", href: "/areas" },
        ]}
        eyebrow="Areas we serve"
        title={
          <>
            One studio in Mississauga, <em>a short drive from you.</em>
          </>
        }
        lead={`Honey Bloom Beauty has one location, at ${contact.address}. These are the measured drive distances and times from nearby cities, with the services clients from each one book most.`}
        actions={
          <>
            <BookBtn />
            <DirBtn />
          </>
        }
      />

      <section className="section" aria-labelledby="areas-title">
        <div className="container">
          <SectionHead
            eyebrow="Nearby cities"
            title={
              <>
                Drive times to <em>Sussex Gate.</em>
              </>
            }
            id="areas-title"
            lead="Distances and times are measured with a routing service and exclude traffic, so allow longer at rush hour."
          />
          <AreasGrid />
        </div>
      </section>

      <section className="section section--flush-top" aria-label="Map">
        <div className="container">
          <div className="map" data-reveal="">
            <iframe title={`Map: ${contact.businessName}, ${contact.address}`} src={mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </section>
    </>
  );
}
