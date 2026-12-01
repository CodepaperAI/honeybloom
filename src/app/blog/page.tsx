import type { Metadata } from "next";
import { BlogGrid } from "@/components/BlogGrid";
import { BookBtn, PageHero, TextLink } from "@/components/ui";
import { listBlogs } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Beauty tips, brow and lash care guides, skincare advice, and salon updates from the Honey Bloom Beauty team in Mississauga.",
  alternates: {
    canonical: "/blog",
  },
};

export const revalidate = 1800;

export default async function BlogPage() {
  const { blogs } = await listBlogs();

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Journal", href: "/blog" },
        ]}
        eyebrow="Journal"
        title={
          <>
            Beauty tips, brow care and <em>studio updates.</em>
          </>
        }
        lead="Guides and inspiration for brows, lashes, skincare, waxing, threading, and henna, written to help you get the most out of every appointment."
      />

      <section className="section" aria-label="Articles">
        <div className="container">
          {blogs.length > 0 ? (
            <BlogGrid posts={blogs} />
          ) : (
            <div className="empty-state">
              <p className="eyebrow">Coming soon</p>
              <h2 className="h2">
                New articles are <em>on the way.</em>
              </h2>
              <p className="lead">
                We&apos;re preparing fresh beauty guides and salon updates. In the meantime, explore our services or book a
                visit.
              </p>
              <div className="btn-row">
                <BookBtn />
                <TextLink href="/services">View services</TextLink>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
