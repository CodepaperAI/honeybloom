import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { formatBlogDate, getBlog, listBlogs } from "@/lib/blog";

export const revalidate = 1800;

type BlogParams = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const { blogs } = await listBlogs();
  return blogs.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogParams): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlog(slug);

  if (!post) {
    return { title: "Article not found" };
  }

  const title = post.meta?.seoTitle ?? post.title;
  const description = post.meta?.seoDescription ?? post.excerpt ?? undefined;

  return {
    title,
    description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.meta?.ogTitle ?? title,
      description: post.meta?.ogDescription ?? description,
      type: "article",
      url: `/blog/${post.slug}`,
      images: post.featuredImage ? [{ url: post.featuredImage, alt: post.title }] : undefined,
    },
  };
}

export default async function BlogPostPage({ params }: BlogParams) {
  const { slug } = await params;
  const post = await getBlog(slug);

  if (!post) {
    notFound();
  }

  const category = post.categories?.[0] ?? post.meta?.articleSection ?? "Article";
  const date = formatBlogDate(post);

  return (
    <article>
      <section className="page-hero" data-hero="">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb" data-hero-fade="">
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/blog">Journal</Link>
              </li>
              <li>
                <span aria-current="page">{category}</span>
              </li>
            </ol>
          </nav>
          <p className="eyebrow" data-hero-fade="">
            {category}
          </p>
          <h1 className="h1 page-hero__title" data-hero-title="">
            {post.title}
          </h1>
          <p className="post-meta" data-hero-fade="">
            {post.authorName ? <span>{post.authorName}</span> : null}
            {date ? <time dateTime={post.publishDate ?? post.createdAt}>{date}</time> : null}
          </p>
        </div>
        {post.featuredImage ? (
          <div className="container page-hero__media">
            <div className="media media--banner">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={post.featuredImage} alt={post.title} />
            </div>
          </div>
        ) : null}
      </section>

      <section className="section">
        <div className="container">
          {post.content ? (
            <div className="prose" dangerouslySetInnerHTML={{ __html: post.content }} />
          ) : post.excerpt ? (
            <div className="prose">
              <p>{post.excerpt}</p>
            </div>
          ) : null}

          {post.tags && post.tags.length > 0 ? (
            <div className="tags">
              {post.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          ) : null}

          <div className="prose-foot">
            <Link className="btn btn--primary" href="/booking">
              Book a visit
            </Link>
            <Link className="btn btn--ghost" href="/blog">
              <ArrowLeft className="icon" aria-hidden="true" />
              More articles
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
